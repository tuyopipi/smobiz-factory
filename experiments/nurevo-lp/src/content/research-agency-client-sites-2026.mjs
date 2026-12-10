// Content page: research report. AI search readiness of the sites linked from web
// design agencies' portfolio pages (likely client sites), compared with the
// agencies' own websites. Japan and other countries, November 2026.
//
// Every number here comes from nurevo-outreach data/survey/raw_2026-11-12.json
// (survey.js). Do not add a figure that is not in that data. The raw file holds
// company names and domains: never publish them, nor any group under 30 sites.
// Linked sites = survey.js clientsOf(): up to 3 external sites linked from an
// agency's works/portfolio pages, checked with lite() (home page + /robots.txt +
// /llms.txt). Only linked sites whose home page was reached are counted.
// Cleaning: hosts linked from 2+ agencies in the whole data set (218 hosts,
// 1,670 agency-site pairs: messaging links, review widgets, theme vendors...)
// are excluded, so each linked site appears once (Japan 1,572, elsewhere 4,814).
// Items use lite() definitions for BOTH linked sites and the agencies' own sites:
// llms = /llms.txt 200, non-HTML, >20 chars; JSON-LD = any ld+json script on the
// home page; Organization-type = @type matching Organization|LocalBusiness|
// Corporation|Store|Restaurant|Clinic|Dentist|Physician|Salon|Hotel|...Service;
// AI blocked = robots.txt disallows "/" for GPTBot, OAI-SearchBot, ClaudeBot or
// PerplexityBot (denominator: all reached sites, with or without robots.txt);
// WordPress = wp-content / wp-includes / generator in the home page HTML.
// Agency figures are for the agencies that have at least one counted linked site
// (Japan 802, elsewhere 2,790), not for all agencies.
// Chi-square (2x2, no correction): every linked-site gap quoted as p<0.001 below
// is p<0.001; WordPress vs not for llms.txt on linked sites: Japan p=0.19,
// elsewhere p=0.64.

const C = {
  IN: ["インド", "India"], SG: ["シンガポール", "Singapore"], PH: ["フィリピン", "Philippines"], CA: ["カナダ", "Canada"],
  AU: ["オーストラリア", "Australia"], ZA: ["南アフリカ", "South Africa"], US: ["アメリカ", "United States"],
  NZ: ["ニュージーランド", "New Zealand"], FR: ["フランス", "France"], GB: ["イギリス", "United Kingdom"],
  BR: ["ブラジル", "Brazil"], IE: ["アイルランド", "Ireland"], JP: ["日本", "Japan"],
};
// [country, linked sites, llms.txt (share), JSON-LD, Organization-type, WordPress, AI blocked, agencies, agencies' own llms.txt]
const COUNTRY = [
  ["IN", "514", "161", "31.3%", "59.7%", "52.1%", "42.4%", "5.6%", "314", "41.1%"],
  ["SG", "224", "64", "28.6%", "68.3%", "59.4%", "47.8%", "8.9%", "139", "46.8%"],
  ["PH", "90", "24", "26.7%", "71.1%", "58.9%", "64.4%", "11.1%", "55", "49.1%"],
  ["CA", "381", "98", "25.7%", "64.6%", "54.9%", "55.1%", "5.8%", "206", "32.0%"],
  ["AU", "592", "151", "25.5%", "64.4%", "53.9%", "50.5%", "5.4%", "348", "32.2%"],
  ["ZA", "123", "31", "25.2%", "64.2%", "60.2%", "55.3%", "3.3%", "74", "33.8%"],
  ["US", "1,886", "404", "21.4%", "64.2%", "53.1%", "59.2%", "5.7%", "1,050", "33.8%"],
  ["NZ", "180", "36", "20.0%", "67.2%", "56.1%", "53.3%", "6.1%", "108", "37.0%"],
  ["FR", "90", "17", "18.9%", "74.4%", "61.1%", "70.0%", "1.1%", "58", "29.3%"],
  ["GB", "375", "68", "18.1%", "70.7%", "57.1%", "60.0%", "5.1%", "224", "33.0%"],
  ["BR", "63", "9", "14.3%", "63.5%", "50.8%", "54.0%", "1.6%", "33", "30.3%"],
  ["IE", "89", "12", "13.5%", "68.5%", "59.6%", "62.9%", "11.2%", "52", "36.5%"],
  ["JP", "1,572", "142", "9.0%", "53.8%", "41.7%", "70.9%", "1.8%", "802", "16.6%"],
];
const countryRows = (i) =>
  COUNTRY.map(([k, n, l, ls, ld, org, wp, blk, a, al]) => [C[k][i], n, i === 0 ? `${l}（${ls}）` : `${l} (${ls})`, ld, org, wp, blk, a, al]);

const MAIN_JA = {
  head: ["項目", "日本：リンク先サイト", "日本：制作会社の自社サイト", "海外：リンク先サイト", "海外：制作会社の自社サイト"],
  rows: [
    ["llms.txt がある", "142（9.0%）", "133（16.6%）", "1,117（23.2%）", "985（35.3%）"],
    ["構造化データ（JSON-LD）がある", "845（53.8%）", "571（71.2%）", "3,110（64.6%）", "2,606（93.4%）"],
    ["Organization 系の型がある", "656（41.7%）", "492（61.3%）", "2,619（54.4%）", "2,294（82.2%）"],
    ["WordPress", "1,115（70.9%）", "752（93.8%）", "2,647（55.0%）", "2,690（96.4%）"],
    ["主要AIボットを robots.txt でブロック", "29（1.8%）", "9（1.1%）", "284（5.9%）", "95（3.4%）"],
    ["llms.txt・JSON-LD・Organization 系の3つともある", "110（7.0%）", "—", "911（18.9%）", "—"],
    ["llms.txt も JSON-LD もない", "712（45.3%）", "—", "1,586（32.9%）", "—"],
  ],
  caption: "分母：日本はリンク先サイト1,572件・制作会社802社、海外はリンク先サイト4,814件・制作会社2,790社（リンク先が1件以上数えられた制作会社）。主要AIボット＝GPTBot・OAI-SearchBot・ClaudeBot・PerplexityBot のいずれか。2026年11月12日集計。",
};
const MAIN_EN = {
  head: ["Item", "Japan: linked sites", "Japan: agencies' own sites", "Outside Japan: linked sites", "Outside Japan: agencies' own sites"],
  rows: [
    ["Has llms.txt", "142 (9.0%)", "133 (16.6%)", "1,117 (23.2%)", "985 (35.3%)"],
    ["Has structured data (JSON-LD)", "845 (53.8%)", "571 (71.2%)", "3,110 (64.6%)", "2,606 (93.4%)"],
    ["Has an Organization-type @type", "656 (41.7%)", "492 (61.3%)", "2,619 (54.4%)", "2,294 (82.2%)"],
    ["WordPress", "1,115 (70.9%)", "752 (93.8%)", "2,647 (55.0%)", "2,690 (96.4%)"],
    ["Blocks a major AI bot in robots.txt", "29 (1.8%)", "9 (1.1%)", "284 (5.9%)", "95 (3.4%)"],
    ["Has all three: llms.txt, JSON-LD, Organization type", "110 (7.0%)", "—", "911 (18.9%)", "—"],
    ["Has neither llms.txt nor JSON-LD", "712 (45.3%)", "—", "1,586 (32.9%)", "—"],
  ],
  caption: "Base: Japan 1,572 linked sites from 802 agencies; outside Japan 4,814 linked sites from 2,790 agencies (agencies with at least one counted linked site). Major AI bot = GPTBot, OAI-SearchBot, ClaudeBot or PerplexityBot. Aggregated 2026-11-12.",
};

const BY_AGENCY_JA = {
  head: ["制作会社の自社サイト", "日本：リンク先で同じ項目がある", "日本：割合", "海外：リンク先で同じ項目がある", "海外：割合"],
  rows: [
    ["llms.txt あり", "64 / 264", "24.2%", "578 / 1,735", "33.3%"],
    ["llms.txt なし", "78 / 1,308", "6.0%", "539 / 3,079", "17.5%"],
    ["JSON-LD あり", "708 / 1,111", "63.7%", "2,976 / 4,508", "66.0%"],
    ["JSON-LD なし", "137 / 461", "29.7%", "134 / 306", "43.8%"],
    ["Organization 系あり", "504 / 973", "51.8%", "2,278 / 3,982", "57.2%"],
    ["Organization 系なし", "152 / 599", "25.4%", "341 / 832", "41.0%"],
    ["WordPress", "1,070 / 1,467", "72.9%", "2,606 / 4,642", "56.1%"],
    ["WordPress 以外", "45 / 105", "42.9%", "41 / 172", "23.8%"],
    ["主要AIボットをブロック", "—（30件未満）", "—", "22 / 162", "13.6%"],
    ["ブロックなし", "25 / 1,553", "1.6%", "262 / 4,652", "5.6%"],
  ],
  caption: "分母：その状態の制作会社からリンクされたサイトの数。例：自社サイトに llms.txt がある日本の制作会社からのリンク先264件のうち64件に llms.txt があった。どの行も、あり・なしの差はカイ二乗検定で p<0.001。",
};
const BY_AGENCY_EN = {
  head: ["Agency's own site", "Japan: linked sites with the same item", "Japan: share", "Outside Japan: linked sites with the same item", "Outside Japan: share"],
  rows: [
    ["Has llms.txt", "64 / 264", "24.2%", "578 / 1,735", "33.3%"],
    ["No llms.txt", "78 / 1,308", "6.0%", "539 / 3,079", "17.5%"],
    ["Has JSON-LD", "708 / 1,111", "63.7%", "2,976 / 4,508", "66.0%"],
    ["No JSON-LD", "137 / 461", "29.7%", "134 / 306", "43.8%"],
    ["Has Organization type", "504 / 973", "51.8%", "2,278 / 3,982", "57.2%"],
    ["No Organization type", "152 / 599", "25.4%", "341 / 832", "41.0%"],
    ["WordPress", "1,070 / 1,467", "72.9%", "2,606 / 4,642", "56.1%"],
    ["Not WordPress", "45 / 105", "42.9%", "41 / 172", "23.8%"],
    ["Blocks a major AI bot", "— (under 30)", "—", "22 / 162", "13.6%"],
    ["No AI bot blocked", "25 / 1,553", "1.6%", "262 / 4,652", "5.6%"],
  ],
  caption: "Base: sites linked from agencies in that state. Example: of 264 sites linked from Japanese agencies whose own site has an llms.txt, 64 had one. Every with/without gap is p<0.001 (chi-square).",
};

const PLATFORM_JA = {
  head: ["リンク先サイト", "件数", "llms.txt", "JSON-LD", "Organization 系", "AIボットのブロック"],
  rows: [
    ["日本：WordPress", "1,115", "94（8.4%）", "730（65.5%）", "584（52.4%）", "11（1.0%）"],
    ["日本：WordPress 以外", "457", "48（10.5%）", "115（25.2%）", "72（15.8%）", "18（3.9%）"],
    ["海外：WordPress", "2,647", "621（23.5%）", "2,293（86.6%）", "1,916（72.4%）", "108（4.1%）"],
    ["海外：WordPress 以外", "2,167", "496（22.9%）", "817（37.7%）", "703（32.4%）", "176（8.1%）"],
  ],
  caption: "WordPress かどうかはリンク先サイトのトップページのHTMLで判定。llms.txt の割合は WordPress とそれ以外で差がありませんでした（日本 p=0.19、海外 p=0.64）。",
};
const PLATFORM_EN = {
  head: ["Linked sites", "Sites", "llms.txt", "JSON-LD", "Organization type", "AI bot blocked"],
  rows: [
    ["Japan: WordPress", "1,115", "94 (8.4%)", "730 (65.5%)", "584 (52.4%)", "11 (1.0%)"],
    ["Japan: not WordPress", "457", "48 (10.5%)", "115 (25.2%)", "72 (15.8%)", "18 (3.9%)"],
    ["Outside Japan: WordPress", "2,647", "621 (23.5%)", "2,293 (86.6%)", "1,916 (72.4%)", "108 (4.1%)"],
    ["Outside Japan: not WordPress", "2,167", "496 (22.9%)", "817 (37.7%)", "703 (32.4%)", "176 (8.1%)"],
  ],
  caption: "WordPress is identified from the linked site's home page HTML. llms.txt shares did not differ between WordPress and other sites (Japan p=0.19, elsewhere p=0.64).",
};

export default {
  slug: "research-agency-client-sites-2026",
  targetQueries: [
    "制作会社 お客様サイト AI検索 対応状況",
    "Web制作会社 制作実績 llms.txt 調査",
    "制作会社 構造化データ 導入率 クライアントサイト",
    "AI検索対策 制作会社 調査データ 2026",
    "web design agency client sites llms.txt survey",
    "agency client websites structured data adoption 2026",
    "do web agencies add llms.txt to client sites",
  ],
  related: ["research-llms-txt-adoption-2026", "research-ai-crawler-blocking-2026", "research-japan-vs-overseas-2026", "agency-new-site-build-ai-search", "agency-aeo-client-handover"],
  locales: {
    ja: {
      title: "制作会社が作ったサイトのAI検索対応：llms.txt 9.0%・構造化データ53.8%【6,386サイト調査】 | Nurevo",
      description: "Web制作会社の制作実績からリンクされたサイト6,386件を調査。日本は llms.txt 9.0%・JSON-LD 53.8%で、制作会社の自社サイト（16.6%・71.2%）より低い。国別・方法・限界。",
      h1: "制作会社が作ったサイトのAI検索対応：制作実績のリンク先6,386件と自社サイトを比較（2026年11月）",
      lead: "Web制作会社の「制作実績」ページからリンクされている外部サイト（多くはお客様のサイトと考えられます）6,386件を調べました。日本の1,572件では llms.txt が9.0%、構造化データ（JSON-LD）が53.8%で、同じ制作会社802社の自社サイト（16.6%・71.2%）より低い値でした。自社サイトで対応している制作会社ほど、リンク先でも同じ項目がある割合が高く出ました。",
      intro: [
        "公開：2026年12月10日。データ：2026年11月12日集計。調査・執筆：Nurevo AEO（Bestie.合同会社）。Nurevo はAI検索対策（AEO）のツールを提供しており、制作会社向けのパートナープログラムも持っているため、この分野に利害があります。",
        "制作会社の自社サイトについては[日本と海外の比較](/ja/guide/research-japan-vs-overseas-2026)、[llms.txt の導入率](/ja/guide/research-llms-txt-adoption-2026)、[AIクローラーのブロック実態](/ja/guide/research-ai-crawler-blocking-2026)にまとめています。このレポートは、制作会社が手がけたと考えられるサイトの側を見たものです。",
      ],
      sections: [
        {
          heading: "要点",
          list: [
            "国内Web制作会社802社の制作実績からリンクされたサイト1,572件では、llms.txt 9.0%、構造化データ（JSON-LD）53.8%、Organization 系の型41.7%でした。同じ制作会社の自社サイト（16.6%・71.2%・61.3%）より低い値です。海外のリンク先4,814件は23.2%・64.6%・54.4%でした。",
            "自社サイトに llms.txt がある国内制作会社のリンク先では24.2%（264件中64件）に llms.txt があり、ない制作会社のリンク先6.0%（1,308件中78件）の約4倍でした。JSON-LD でも63.7%と29.7%、Organization 系でも51.8%と25.4%と、同じ傾向でした（いずれも p<0.001）。",
            "リンク先サイトで主要AIボット（GPTBot・OAI-SearchBot・ClaudeBot・PerplexityBot のいずれか）を robots.txt でブロックしていたのは日本1.8%（29件）、海外5.9%（284件）でした。リンク先の WordPress の割合は日本70.9%、海外55.0%です。",
          ],
        },
        {
          heading: "調査概要",
          list: [
            "対象：Web制作会社の自社サイトに載っている「制作実績」「Works」などのページからリンクされた外部サイト。制作会社の自社サイトは、日本が制作会社であることを確認できた3,352件、海外が当社の制作会社リスト20,335件で、そのうちトップページに到達できたのは15,838件（日本2,486件、海外13,352件）です。一般企業のサイト全体ではありません。",
            "リンク先の拾い方：各制作会社のトップページから実績ページを最大2ページたどり、実績の詳細ページなどにある外部サイトへのリンクを1社につき最大3件、自動で拾いました。リンク先が1件以上拾えた制作会社は日本1,026社、海外4,530社です。",
            "除外：2社以上の制作会社からリンクされていたサイト（218サイト、1,670件分。メッセージアプリの連絡用リンク、口コミ・解析サービス、テーマの配布元など、お客様のサイトでないものが多かったため）は数えていません。そのうえでトップページに到達できたリンク先は、日本1,572件（制作会社802社）、海外4,814件（同2,790社）、計6,386件です。",
            "取得したもの：リンク先サイトのトップページ、/robots.txt、/llms.txt を1回ずつ（User-Agent：NurevoSurvey/1.0）。2026年11月上旬から11月12日にかけて取得しました。",
            "判定方法：llms.txt＝/llms.txt がステータス200で、HTMLではない20文字を超えるテキスト。JSON-LD＝トップページに application/ld+json がある。Organization 系＝構造化データの型に Organization・LocalBusiness・Corporation・Store・Restaurant・Clinic・Dentist・Physician・Salon・Hotel や「〜Service」を含む。AIボットのブロック＝robots.txt がトップページ（/）を GPTBot・OAI-SearchBot・ClaudeBot・PerplexityBot のいずれかに対して禁止（robots.txt がないサイトも分母に含む）。WordPress＝トップページのHTMLで判定。比較のため、制作会社の自社サイトも同じ定義で数え直しています（そのため他のレポートの数字とは少し異なります）。",
            "国は、制作会社を集めたリストの国です（リンク先サイトの所在国ではありません）。統計はカイ二乗検定（2×2、補正なし）です。",
          ],
        },
        {
          heading: "結果：リンク先サイトと制作会社の自社サイト",
          paragraphs: [
            "日本・海外とも、リンク先サイトはすべての項目で制作会社の自社サイトより低い値でした（AIボットのブロックはリンク先のほうが高い値で、海外は p<0.001、日本は1.8%と1.1%で統計的な差はありません〔p=0.18〕）。日本のリンク先の45.3%（712件）は、llms.txt も JSON-LD もありませんでした。",
            "日本と海外のリンク先を比べると、llms.txt（9.0% と 23.2%）、JSON-LD（53.8% と 64.6%）、Organization 系（41.7% と 54.4%）は海外が高く、WordPress の割合（70.9% と 55.0%）は日本が高い値でした（いずれも p<0.001）。",
            "なお、リンク先が数えられた国内制作会社802社の自社サイトの llms.txt は16.6%で、国内の制作会社サイト全体（13.4%）より高めです。実績ページから外部サイトにリンクしている制作会社に偏っている点に注意してください。",
          ],
          table: MAIN_JA,
        },
        {
          heading: "自社サイトで対応している制作会社のリンク先",
          paragraphs: [
            "制作会社の自社サイトに、ある項目があるかないかで分けて、リンク先サイトにも同じ項目がある割合を比べました。どの項目でも、自社サイトにある制作会社のリンク先のほうが割合が高く出ました。",
            "制作会社単位で見ると、自社サイトに llms.txt がある国内制作会社133社のうち50社（37.6%）は、リンク先の少なくとも1サイトに llms.txt がありました（llms.txt がない制作会社では669社中73社、10.9%）。海外では985社中439社（44.6%）と1,805社中474社（26.3%）です。",
            "これは同時に見られるという事実です。リンク先の設定をその制作会社が入れたかどうか、制作後に誰が更新したかは判定していません。",
          ],
          table: BY_AGENCY_JA,
        },
        {
          heading: "リンク先が WordPress かどうか",
          paragraphs: [
            "リンク先サイトの JSON-LD と Organization 系の型は、WordPress のサイトで高く、WordPress 以外で低い値でした。一方、llms.txt の割合は WordPress とそれ以外で差がありませんでした。",
            "自社サイトに llms.txt がある制作会社のリンク先で llms.txt が多い傾向は、リンク先が WordPress のとき（日本24.5%と5.1%、海外39.3%と14.6%）にも、WordPress 以外のとき（日本23.6%と8.1%、海外26.1%と21.1%）にも見られました。",
          ],
          table: PLATFORM_JA,
        },
        {
          heading: "国・地域別",
          paragraphs: [
            "リンク先サイトが30件以上ある国・地域を、リンク先の llms.txt の割合が高い順に並べました。右端は、その国のリンク先が数えられた制作会社の自社サイトの llms.txt の割合です。すべての国で、リンク先の割合は自社サイトより低い値でした。件数の少ない国は振れ幅が大きいので、件数とあわせて見てください。",
          ],
          table: {
            head: ["国・地域", "リンク先サイト", "llms.txt", "JSON-LD", "Organization 系", "WordPress", "AIボットのブロック", "制作会社の数", "制作会社の自社サイトの llms.txt"],
            rows: countryRows(0),
            caption: "国は制作会社を集めたリストの国。リンク先サイト30件未満の国は載せていません。",
          },
        },
        {
          heading: "引用・転載について",
          paragraphs: [
            "この調査の数字・表は、出典「Nurevo AEO 調査（nurevo.jp）」と、このページへのリンクを明記すれば、自由に引用・転載できます。そのまま使える1文：",
          ],
          list: [
            "国内Web制作会社802社の制作実績からリンクされたサイト1,572件のうち、llms.txt があったのは9.0%、構造化データ（JSON-LD）があったのは53.8%で、同じ制作会社の自社サイト（16.6%・71.2%）より低かった（Nurevo AEO 調査、2026年11月）。",
            "自社サイトに llms.txt がある国内Web制作会社の制作実績のリンク先では24.2%に llms.txt があり、ない制作会社のリンク先（6.0%）の約4倍だった（Nurevo AEO 調査、2026年11月）。",
            "自社サイトに構造化データ（JSON-LD）がある国内Web制作会社の制作実績のリンク先では63.7%に JSON-LD があり、ない制作会社のリンク先では29.7%だった（Nurevo AEO 調査、2026年11月）。",
            "海外のWeb制作会社の制作実績のリンク先サイト4,814件では llms.txt が23.2%、JSON-LD が64.6%で、日本のリンク先（9.0%・53.8%）より高かった（Nurevo AEO 調査、2026年11月）。",
            "Web制作会社の制作実績のリンク先サイトで、robots.txt で主要AIボットをブロックしていたのは日本1.8%、海外5.9%だった（Nurevo AEO 調査、2026年11月）。",
          ],
        },
        {
          heading: "この調査の限界",
          list: [
            "リンク先サイトは実績ページから自動で拾ったもので、お客様のサイトであること、その制作会社が作ったことを1件ずつ確認してはいません。2社以上からリンクされたサイトは除きましたが、1社だけがリンクしているお客様以外のサイトは残っている可能性があります。",
            "リンク先の今の状態を見ています。制作した時点の状態か、その後にお客様や別の会社が変更したものかは分かりません。",
            "見たのはトップページと、ドメイン直下の /robots.txt・/llms.txt だけです。下層ページの構造化データや、別の場所にある llms.txt は数えていません。内容の正しさや、AIサービスが実際に読んでいるかは評価していません。",
            "各サイト1回の取得で、到達できなかったサイト（一時的なエラーやボット対策を含む）は含みません。ボット対策のページが返ってきたサイトは、項目が「なし」に数えられている場合があります。",
            "対象はWeb制作会社とその実績のリンク先で、一般企業や店舗のサイト全体の傾向ではありません。リストは当社が集めたもので、国ごとに集め方や件数が異なります。国どうしの比較は目安です。",
          ],
        },
        {
          heading: "Nurevo の見方（意見）",
          paragraphs: [
            "ここからは事実ではなく当社の意見です。llms.txt や構造化データを入れても、AIの回答に必ず登場するわけではありません（当社の[別の調査](/ja/guide/aeo-signals-ai-answers-study)では、サイト側の対策と登場率の関係は見られませんでした）。そのうえで、自社サイトで対応している制作会社ほどリンク先でも同じ項目がある、という結果は、制作会社の自社サイトでの取り組みとお客様のサイトの状態が近いことを示していると考えます。制作会社が新しく作るサイトや保守しているサイトで、トップページの構造化データと robots.txt を一度確認しておくことには意味があると考えます。",
          ],
        },
        {
          heading: "お客様のサイトを確認するには",
          paragraphs: [
            "[無料チェック](https://nurevo.jp/check)で、llms.txt・構造化データ・AIクローラーの許可状況を1分で確認できます。WordPress なら [Nurevo WebMCP プラグイン](https://wordpress.org/plugins/nurevo-webmcp/)で llms.txt と構造化データを出せます。お客様のサイトにまとめて導入したい制作会社の方は[パートナープログラム](https://nurevo.jp/partner/)をご覧ください。",
          ],
        },
      ],
      faqs: [
        { q: "制作会社が作ったサイトは、AI検索への対応が進んでいますか？", a: "この調査では、国内Web制作会社の制作実績からリンクされたサイト1,572件のうち、llms.txt があったのは9.0%、構造化データ（JSON-LD）は53.8%で、制作会社の自社サイト（16.6%・71.2%）より低い値でした（2026年11月）。" },
        { q: "自社サイトで対応している制作会社は、お客様のサイトでも対応していますか？", a: "同時に見られる傾向はありました。自社サイトに llms.txt がある国内制作会社のリンク先では24.2%、ない制作会社のリンク先では6.0%に llms.txt がありました。誰が設定したかは判定していません。" },
        { q: "海外と比べるとどうですか？", a: "海外の制作会社のリンク先4,814件では llms.txt 23.2%、JSON-LD 64.6%で、日本（9.0%・53.8%）より高い値でした。ただし国ごとにリストの集め方や件数が違うため、比較は目安です。" },
        { q: "お客様のサイトかどうかはどう判断しましたか？", a: "制作実績のページからリンクされた外部サイトを自動で拾い、2社以上からリンクされていたサイト（連絡用アプリや外部サービスが多い）を除きました。1件ずつお客様のサイトか確認したわけではありません。" },
        { q: "数字を記事で使ってもいいですか？", a: "はい。出典「Nurevo AEO 調査（nurevo.jp）」とこのページへのリンクを明記すれば、自由に引用・転載できます。" },
      ],
      relatedHeading: "関連ガイド",
      cta: {
        heading: "お客様のサイトを確認",
        body: "無料チェックで、llms.txt・構造化データ・AIクローラーの許可状況が分かります。AIの回答に出ることを保証するものではありません。",
        label: "無料でチェックする",
        href: "/check",
        secondary: { label: "制作会社向けパートナー", href: "/partner/" },
      },
      footnote: "調査：Nurevo AEO（Bestie.合同会社）。記載の社名・サービス名は各社の商標です。個別の会社名・ドメインは公開しません。",
    },
    en: {
      title: "AI Search Readiness of Agency-Built Sites: 6,386 Portfolio Sites (2026) | Nurevo",
      description: "We checked 6,386 sites linked from web design agency portfolios. Outside Japan 23.2% had an llms.txt and 64.6% JSON-LD, below the agencies' own sites (35.3%, 93.4%).",
      h1: "AI search readiness of the sites web design agencies build: 6,386 portfolio-linked sites vs. the agencies' own sites (November 2026)",
      lead: "We checked 6,386 external sites linked from web design agencies' portfolio pages, most of which are likely client sites. Outside Japan, 23.2% of these 4,814 sites had an llms.txt and 64.6% had JSON-LD structured data, below the 35.3% and 93.4% on the same agencies' own websites. In Japan the linked sites stood at 9.0% and 53.8%. Agencies that had an item on their own site were more likely to have it on the sites they link to.",
      intro: [
        "Published 2026-12-10. Data aggregated 2026-11-12. Research by Nurevo AEO (Bestie.合同会社). Nurevo sells AI search optimization (AEO) tools and runs a partner program for agencies, and so has an interest in this topic.",
        "Agencies' own websites are covered in [Japan vs. other countries](/guide/research-japan-vs-overseas-2026), [llms.txt adoption](/guide/research-llms-txt-adoption-2026) and [AI crawler blocking](/guide/research-ai-crawler-blocking-2026). This report looks at the sites agencies appear to have built.",
      ],
      sections: [
        {
          heading: "Key findings",
          list: [
            "Of 4,814 sites linked from the portfolios of 2,790 web design agencies outside Japan, 23.2% had an llms.txt, 64.6% had JSON-LD and 54.4% an Organization-type schema, against 35.3%, 93.4% and 82.2% on the agencies' own sites. In Japan (1,572 linked sites, 802 agencies) the linked sites stood at 9.0%, 53.8% and 41.7%.",
            "Sites linked by agencies that have an llms.txt themselves had one more often: 33.3% (578 of 1,735) against 17.5% (539 of 3,079) outside Japan, and 24.2% against 6.0% (about four times) in Japan. The same pattern held for JSON-LD (66.0% vs 43.8% outside Japan) and Organization type (57.2% vs 41.0%); all p<0.001.",
            "5.9% of linked sites outside Japan (284) and 1.8% in Japan (29) blocked at least one major AI bot (GPTBot, OAI-SearchBot, ClaudeBot or PerplexityBot) in robots.txt. 55.0% of linked sites outside Japan ran WordPress, against 96.4% of the agencies' own sites.",
          ],
        },
        {
          heading: "About the survey",
          list: [
            "Population: external sites linked from the works or portfolio pages of web design agencies' own websites. The agency sites are 3,352 confirmed agencies in Japan and 20,335 from our agency lists elsewhere; 15,838 home pages could be reached (2,486 in Japan, 13,352 elsewhere). This is not a sample of all business websites.",
            "How linked sites were picked: from each agency's home page we followed up to two works/portfolio pages and automatically picked up to three external sites linked from them (usually from project detail pages). At least one was found for 1,026 agencies in Japan and 4,530 elsewhere.",
            "Exclusions: sites linked from two or more agencies (218 sites, 1,670 links — mostly messaging links, review and analytics services and theme vendors rather than clients) are not counted. The remaining linked sites whose home page was reached are 1,572 in Japan (802 agencies) and 4,814 elsewhere (2,790 agencies), 6,386 in total.",
            "Fetched: each linked site's home page, /robots.txt and /llms.txt, once each (User-Agent: NurevoSurvey/1.0), between early November and 2026-11-12.",
            "How things were judged: llms.txt = /llms.txt returns 200 with non-HTML text over 20 characters. JSON-LD = an application/ld+json script on the home page. Organization type = a schema @type such as Organization, LocalBusiness, Corporation, Store, Restaurant, Clinic, Dentist, Physician, Salon, Hotel or a type ending in \"Service\". AI bot blocked = robots.txt disallows \"/\" for GPTBot, OAI-SearchBot, ClaudeBot or PerplexityBot (sites without robots.txt stay in the base). WordPress = detected in the home page HTML. For a fair comparison the agencies' own sites were re-counted with the same definitions, so figures differ slightly from our other reports.",
            "Country = the country of the agency list, not where the linked site is based. Statistics: chi-square test (2×2, no continuity correction).",
          ],
        },
        {
          heading: "Results: linked sites vs. the agencies' own sites",
          paragraphs: [
            "In Japan and elsewhere, linked sites scored lower than the agencies' own sites on every item, and blocked AI bots more often (outside Japan 5.9% vs 3.4%, p<0.001; in Japan 1.8% vs 1.1%, not statistically significant, p=0.18). 32.9% of linked sites outside Japan (1,586) and 45.3% in Japan (712) had neither an llms.txt nor JSON-LD.",
            "Linked sites outside Japan had higher shares than those in Japan for llms.txt (23.2% vs 9.0%), JSON-LD (64.6% vs 53.8%) and Organization type (54.4% vs 41.7%), while Japan had more WordPress (70.9% vs 55.0%); all p<0.001.",
            "Agencies with linked sites are not a random subset: in Japan, 16.6% of these 802 agencies had an llms.txt on their own site, above the 13.4% for all Japanese agency sites.",
          ],
          table: MAIN_EN,
        },
        {
          heading: "Sites linked by agencies that do it on their own site",
          paragraphs: [
            "We split linked sites by whether the agency's own site has an item, and compared how often the linked site has the same item. For every item, agencies that have it on their own site link to sites that have it more often.",
            "Per agency: 439 of 985 agencies outside Japan with an llms.txt (44.6%) had at least one linked site with one, against 474 of 1,805 (26.3%) without. In Japan the figures are 50 of 133 (37.6%) and 73 of 669 (10.9%).",
            "This is co-occurrence. We did not check whether the agency set up the linked site's files, or who changed the site after launch.",
          ],
          table: BY_AGENCY_EN,
        },
        {
          heading: "WordPress and other platforms",
          paragraphs: [
            "Among linked sites, JSON-LD and Organization types were far more common on WordPress than on other platforms. llms.txt shares, however, did not differ between them.",
            "The link between the agency's own llms.txt and the linked site's appeared both on WordPress linked sites (39.3% vs 14.6% outside Japan; 24.5% vs 5.1% in Japan) and on other platforms (26.1% vs 21.1% outside Japan; 23.6% vs 8.1% in Japan).",
          ],
          table: PLATFORM_EN,
        },
        {
          heading: "By country",
          paragraphs: [
            "Countries and territories with at least 30 linked sites, ordered by the linked sites' llms.txt share. The last column is the llms.txt share on the own sites of the agencies counted for that country. In every country the linked sites were below the agencies' own sites. Small groups vary more, so read shares together with counts.",
          ],
          table: {
            head: ["Country / territory", "Linked sites", "llms.txt", "JSON-LD", "Organization type", "WordPress", "AI bot blocked", "Agencies", "Agencies' own llms.txt"],
            rows: countryRows(1),
            caption: "Country = country of the agency list. Countries with fewer than 30 linked sites are not shown.",
          },
        },
        {
          heading: "Citing this survey",
          paragraphs: [
            "You may quote and republish the figures and tables freely, as long as you credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page. Sentences ready to quote:",
          ],
          list: [
            "Of 4,814 sites linked from the portfolios of web design agencies outside Japan, 23.2% had an llms.txt and 64.6% had JSON-LD structured data, against 35.3% and 93.4% on the agencies' own websites (Nurevo AEO survey, November 2026).",
            "33.3% of sites linked from the portfolios of web design agencies that have an llms.txt themselves had one, against 17.5% for agencies without one (Nurevo AEO survey, November 2026, outside Japan).",
            "Only 55.0% of the sites linked from web design agencies' portfolios ran WordPress, against 96.4% of the agencies' own websites (Nurevo AEO survey, November 2026, outside Japan).",
            "5.9% of sites linked from web design agencies' portfolios blocked GPTBot, OAI-SearchBot, ClaudeBot or PerplexityBot in robots.txt, against 3.4% of the agencies' own sites (Nurevo AEO survey, November 2026, outside Japan).",
            "In the United States, 21.4% of 1,886 sites linked from web design agency portfolios had an llms.txt, against 33.8% of the agencies' own sites (Nurevo AEO survey, November 2026).",
          ],
        },
        {
          heading: "Limitations",
          list: [
            "Linked sites were picked up automatically from portfolio pages and were not individually confirmed as client sites or as built by that agency. Sites linked by two or more agencies were removed, but some non-client sites linked by a single agency may remain.",
            "We see each linked site as it is now, not as it was delivered; the client or another vendor may have changed it since.",
            "Only the home page and /robots.txt and /llms.txt at the domain root were checked. Structured data on inner pages and llms.txt files elsewhere are not counted. We did not assess correctness or whether AI services use these files.",
            "One fetch per site. Unreachable sites (including temporary errors and bot protection) are excluded; sites that served a bot-protection page may be counted as lacking items.",
            "The population is web design agencies and the sites they link to, not businesses in general. The lists are our own and differ by country in how they were built and their size; treat country comparisons as indicative.",
          ],
        },
        {
          heading: "Our reading (opinion)",
          paragraphs: [
            "What follows is our opinion, not a finding. Adding llms.txt or structured data does not guarantee appearing in AI answers (in [another of our studies](/guide/aeo-signals-ai-answers-study), on-site signals showed no relationship with appearance). Still, the finding that agencies which do these things on their own site are more likely to have them on the sites they link to suggests that an agency's own practice and its clients' sites tend to go together. For sites an agency builds or maintains, a one-time check of home page structured data and robots.txt seems worthwhile.",
          ],
        },
        {
          heading: "Check your clients' sites",
          paragraphs: [
            "The [free check](https://nurevo.jp/check) shows llms.txt, structured data and AI crawler access in about a minute. On WordPress, the [Nurevo WebMCP plugin](https://wordpress.org/plugins/nurevo-webmcp/) publishes an llms.txt and structured data. Agencies that want to roll it out across client sites can see the [partner program](https://nurevo.jp/partner/).",
          ],
        },
      ],
      faqs: [
        { q: "Are agency-built sites ready for AI search?", a: "In this survey, 23.2% of 4,814 sites linked from agency portfolios outside Japan had an llms.txt and 64.6% had JSON-LD, below the 35.3% and 93.4% on the agencies' own sites (November 2026)." },
        { q: "Do agencies that use llms.txt also add it to client sites?", a: "There is co-occurrence: 33.3% of sites linked by agencies outside Japan with an llms.txt had one, against 17.5% for agencies without one. We did not check who created the files." },
        { q: "How does Japan compare?", a: "Sites linked from Japanese agency portfolios had lower shares: llms.txt 9.0% and JSON-LD 53.8% (1,572 sites). Lists differ by country, so treat comparisons as indicative." },
        { q: "How did you decide which sites are client sites?", a: "We automatically picked external sites linked from portfolio pages and removed sites linked by two or more agencies (mostly messaging links and third-party services). Sites were not confirmed one by one." },
        { q: "Can I use these figures in an article?", a: "Yes. Credit \"Nurevo AEO survey (nurevo.jp)\" and link to this page, and you may quote and republish them freely." },
      ],
      relatedHeading: "Related guides",
      cta: {
        heading: "Check your clients' sites",
        body: "The free check shows llms.txt, structured data and AI crawler access. It does not guarantee appearing in AI answers.",
        label: "Run the free check",
        href: "/check",
        secondary: { label: "Partner program for agencies", href: "/partner/" },
      },
      footnote: "Research by Nurevo AEO (Bestie.合同会社). Product and company names are trademarks of their owners. Individual companies and domains are not published.",
    },
  },
};
