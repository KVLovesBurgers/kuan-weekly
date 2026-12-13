import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { StudentHero } from "@/components/StudentHero";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { LiteYouTube } from "@/components/LiteYouTube";
import { InstagramIcon, SocialDm } from "@/components/SocialDm";
import { SampleImg } from "@/components/SampleImg";
import { DiagCta } from "@/components/DiagCta";
import { Motion } from "@/components/Motion";
import { cachedSeatsRemaining } from "@/lib/seats";
import { TierPrices } from "@/components/TierPrices";
import { OpenLessons } from "@/components/OpenLessons";
import { OPEN_TIERS, MIN_MONTHLY, CAP_DATE, GSAT_DATE, capCountdownNote, capDaysLeft, gsatDaysLeft, PRICE_RULE, TIER_PRICES, SAMPLE, SAT_BOOK, SHORTS, SITE, SOCIAL, money, TIERED_YEARLY_TEXT, yearlyFromMonthly, COMBO, LESSON_PRICE } from "@/lib/config";
import { EXAM_CAMPAIGN, packMailtoHref } from "@/lib/exam-campaign";
import { previewHref } from "@/lib/lesson-preview";

// 行銷首頁改 ISR：邊緣快取、每 5 分鐘背景重算一次；後台開席時 revalidatePath("/") 會立即更新。
export const revalidate = 300;

/** 會考數學總複習課。早鳥至 12/25，12/26 起為定價。 */
const HUIKAO_EARLY = 2490;
const HUIKAO_REGULAR = 2690;
const COMBO_HREF = "/login?next=" + encodeURIComponent("/subscribe?offer=combo");

const homeTitle = "會考數學總複習課｜早鳥 NT$2,490｜寬數";
const homeDescription =
  "吳寬老師的會考數學總複習課：20 集主課＋4 次階段小測＋3 次模考，涵蓋國一～國三 1～6 冊。已完成 E01～E11／Q1／Q2／模考①②，付款後馬上給，其餘 1/18 前補齊。早鳥 NT$2,490（12/25 前付款），12/26 起 NT$2,690。另有週練＋週課與第三次段考加強卷。";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: SITE.url,
  },
  twitter: {
    title: homeTitle,
    description: homeDescription,
  },
};

const offersLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.name,
  url: SITE.url,
  makesOffer: [
    {
      "@type": "Offer",
      name: "會考數學總複習課｜早鳥",
      price: HUIKAO_EARLY,
      priceCurrency: "TWD",
      url: `${SITE.url}/huikao`,
      priceValidUntil: "2026-12-25",
    },
    {
      "@type": "Offer",
      name: `寬數週練＋週課合購｜按月｜${COMBO.gradesLabel}`,
      price: COMBO.monthly,
      priceCurrency: "TWD",
      url: `${SITE.url}/subscribe?offer=combo`,
    },
    {
      "@type": "Offer",
      name: `寬數週練＋週課合購｜按年｜${COMBO.gradesLabel}`,
      price: yearlyFromMonthly(COMBO.monthly),
      priceCurrency: "TWD",
      url: `${SITE.url}/subscribe?offer=combo`,
    },
    ...(Object.keys(TIER_PRICES) as (keyof typeof TIER_PRICES)[]).map((k) => ({
      "@type": "Offer",
      name: `單訂週練｜按月｜${TIER_PRICES[k].label}（${TIER_PRICES[k].grades}）`,
      price: TIER_PRICES[k].monthly,
      priceCurrency: "TWD",
      url: `${SITE.url}/#pricing`,
    })),
    ...(Object.keys(TIER_PRICES) as (keyof typeof TIER_PRICES)[]).map((k) => ({
      "@type": "Offer",
      name: `單訂週練｜按年｜${TIER_PRICES[k].label}（${TIER_PRICES[k].grades}）`,
      price: yearlyFromMonthly(TIER_PRICES[k].monthly),
      priceCurrency: "TWD",
      url: `${SITE.url}/#pricing`,
    })),
  ],
};


export default async function HomePage() {
  const remaining = await cachedSeatsRemaining();
  const full = remaining <= 0;
  const now = new Date();
  const daysLeft = gsatDaysLeft(now);
  const capDays = capDaysLeft(now);
  const capNote = capCountdownNote(now);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offersLd) }} />
      <Header />
      <main id="main">
        <Suspense fallback={null}>
          <StudentHero />
        </Suspense>

        <section className="hero" aria-labelledby="huikao-title">
          <div className="wrap hero-grid">
            <div>
              <p className="product-rank"><span className="rank-no">01</span>主推課程</p>
              <div className="countdown-list">
                {capDays > 0 ? (
                  <p className="countdown-chip" title={`116 年國中教育會考 ${CAP_DATE.slice(0, 10)} 起`}>
                    距離 116 會考（2027/5/15）還有 <strong>{capDays}</strong> 天
                  </p>
                ) : capNote ? (
                  <p className="countdown-chip" title={`116 年國中教育會考 ${CAP_DATE.slice(0, 10)} 起`}>
                    {capNote}
                  </p>
                ) : null}
              </div>
              <h1 id="huikao-title" className="display hero-title">
                <span className="hl hl-1">會考數學總複習課</span>
              </h1>
              <p className="kicker hero-credential">吳寬老師｜交大應數｜國中數學教師｜SAT・AMC・會考・學測</p>
              <p className="hero-result">
                <strong>成效一例：學測數學 11 級到分科 58 級。重考生躍升 6 級分。</strong>
              </p>
              <p className="hero-facts-copy">
                涵蓋國一～國三 1～6 冊會考全範圍。共 20 集主課＋4 次階段小測＋3 次模考。每集 8～12 分鐘主影片＋學生題本＋三欄家長詳解。已完成 E01～E11／Q1／Q2／模考①②，付款後馬上給；其餘 1/18 前補齊。
              </p>
              <p className="hero-price">
                <strong>
                  早鳥 {SITE.currency}
                  {money(HUIKAO_EARLY)}
                </strong>
                <span className="hero-price-tiers">12/25 前付款。12/26 起 {SITE.currency}{money(HUIKAO_REGULAR)}。</span>
              </p>
              <div className="cta-row">
                <Link href="/huikao" className="btn btn-steel btn-lg">
                  查看課程與試看
                </Link>
              </div>
            </div>
            <aside className="hero-panel" aria-label="會考課早鳥與交付">
              <p className="kicker">早鳥價</p>
              <p className="hero-panel-price">
                {SITE.currency}
                {money(HUIKAO_EARLY)}
              </p>
              <p className="hero-panel-note">12/25 前付款。12/26 起 {SITE.currency}{money(HUIKAO_REGULAR)}。</p>
              <ul className="hero-deliver">
                <li>
                  <strong>已完成，付款後馬上給</strong>
                  <br />
                  E01～E11／Q1／Q2／模考①②
                </li>
                <li>
                  <strong>其餘 1/18 前補齊</strong>
                  <br />
                  共 20 集主課＋4 次階段小測＋3 次模考
                </li>
                <li>
                  <strong>每一集都有</strong>
                  <br />
                  8～12 分鐘主影片＋學生題本＋三欄家長詳解
                </li>
              </ul>
              <Link href="/huikao" className="btn btn-steel btn-lg">
                了解會考課
              </Link>
            </aside>
          </div>
          <div className="wrap stats">
            <div>
              <strong className="display">20 集主課</strong>
              <span className="sub">4 次階段小測＋3 次模考</span>
            </div>
            <div>
              <strong className="display">8～12 分鐘</strong>
              <span className="sub">主影片＋學生題本＋三欄家長詳解</span>
            </div>
            <div>
              <strong className="display">1～6 冊</strong>
              <span className="sub">國一～國三會考全範圍</span>
            </div>
          </div>
        </section>

        <section id="weekly" className="section product-next" aria-labelledby="weekly-title">
          <div className="wrap">
            <div className="product-split">
              <div>
                <p className="product-rank"><span className="rank-no">02</span>每週跟進度</p>
                <h2 id="weekly-title" className="display">寬數週練＋週課</h2>
                <p className="product-promise display">
                  公式背熟了，
                  <br />
                  考試還是丟分。
                </p>
                <p className="muted" style={{ marginTop: 12, maxWidth: 560 }}>
                  段考丟分，多半不是公式沒背到。題目一轉彎，就不知道第一步該走哪。週課把單元拆開講完；週練每週把必錯題練到不錯。家長照著詳解就能對答案。先對準國中；高中學測、SAT、AMC 也可以只訂週練。
                </p>
                <p className="countdown-chip" title={`116 學年度學測 ${GSAT_DATE.slice(0, 10)} 起`} style={{ color: "inherit" }}>
                  距離 116 學測（2027/1/22）還有 <strong>{daysLeft}</strong> 天
                </p>
                <p className="product-price">
                  <strong>
                    {SITE.currency}
                    {money(COMBO.monthly)}
                  </strong>
                  <span>國一～國三合購月費。年繳 {SITE.currency}{money(yearlyFromMonthly(COMBO.monthly))}（＝月費×10，省 2 個月）。</span>
                  <span>
                    也可單訂週練，{SITE.currency}
                    {money(MIN_MONTHLY)} /月起・{OPEN_TIERS.map((k) => `${TIER_PRICES[k].label} ${money(TIER_PRICES[k].monthly)}`).join("・")}
                  </span>
                </p>
                <ul className="offer-includes">
                  <li>4 段影片：觀念＋進階</li>
                  <li>每週進度題本與家長詳解</li>
                </ul>
                <div className="cta-row">
                  <Link href="/preview" className="btn btn-ink btn-lg">
                    先看週課第一段
                  </Link>
                  {full ? (
                    <Link href="/waitlist" className="btn btn-steel btn-lg">
                      登記候補
                    </Link>
                  ) : (
                    <Link href={COMBO_HREF} className="btn btn-steel btn-lg">
                      開始合購
                    </Link>
                  )}
                </div>
                <p className="muted" style={{ margin: "10px 0 0", fontSize: 14 }}>
                  <a href="#pricing" className="u">完整方案比較</a>
                  {" · "}
                  <Link href="/sample?track=jh" className="u">免費領國中週練試閱</Link>
                </p>
              </div>
              <Link href="/sample?track=jh" className="hero-preview" aria-label="免費領國中週練試閱：學生題本第一頁">
                <span className="hero-preview-page hero-preview-page--back" aria-hidden="true">
                  <SampleImg kind="parent" pack="jh" alt="" sizes="300px" />
                </span>
                <span className="hero-preview-page">
                  <SampleImg
                    kind="student"
                    pack="jh"
                    alt="寬數週練國中試閱學生題本第一頁"
                    sizes="340px"
                  />
                </span>
                <span className="hero-preview-tag">國中試閱・跟段考範圍練</span>
              </Link>
            </div>
            <div className="stats">
              <div>
                <strong className="display">跟學校進度</strong>
                <span className="sub">依年級、版本與段考範圍出題</span>
              </div>
              <div>
                <strong className="display">兩份 PDF</strong>
                <span className="sub">學生題本＋家長解答，按孩子計價</span>
              </div>
              <div>
                <strong className="display">四段影片</strong>
                <span className="sub">週課：觀念 3 段＋進階 1 段</span>
              </div>
            </div>
          </div>
        </section>

        <section id="exam-pack" className="exam-band" aria-label={EXAM_CAMPAIGN.packTitle}>
          <div className="wrap">
            <p className="product-rank"><span className="rank-no">03</span>段考前加強</p>
            <div className="exam-card">
              <div>
                <p className="kicker">{EXAM_CAMPAIGN.kicker}</p>
                <h2 className="exam-card-h display">{EXAM_CAMPAIGN.packTitle}</h2>
                <p className="sub">國中（國一～國三）偏難加強卷，{EXAM_CAMPAIGN.packAim}也有高一、高二數A卷。國中約 1/15–1/20，高中約 1/18–1/19。每級兩份 PDF：學生卷可列印作答，詳解家長卷附答案與步驟。電子檔，付款確認後傳送。</p>
                <p className="exam-card-price"><strong>單級 NT$99</strong>・<strong>全套（國一～高二）NT$399</strong></p>
              </div>
              <div className="exam-card-cta">
                <a className="btn btn-steel btn-lg" href={SOCIAL.instagramUrl} target="_blank" rel="noopener">私訊 IG {SOCIAL.handle}</a>
                <a className="btn btn-quiet" href={SOCIAL.facebookUrl} target="_blank" rel="noopener">私訊 FB {SOCIAL.facebookName}</a>
                <a className="btn btn-quiet" href={packMailtoHref}>Email 告知年級或全套</a>
                <a className="u" href="https://kuanmath.vercel.app/#exam99" target="_blank" rel="noopener">看各級範圍 →</a>
                <Link href="/exam-pack" className="u">先看題目與詳解試閱</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="diag-band" aria-label="免費段考弱點檢測">
          <div className="wrap">
            <DiagCta src="home-diag" variant="banner" />
          </div>
        </section>

        <section id="lesson" className="section">
          <div data-reveal className="wrap">
            <p className="kicker">週課開放單元</p>
            <h2 className="display">現在就能看的單元</h2>
            <p className="muted" style={{ maxWidth: 640 }}>
              公式會背，變形題還是停住，因為第一步沒有被拆開。週課不另開一套進度，對準國中課本的單元：先把觀念走完，再練進階那一題。
            </p>
            <div className="card" style={{ marginTop: 28 }}>
              <h3>目前開放單元</h3>
              <OpenLessons />
              <p className="lesson-shop">
                <strong>單堂 {SITE.currency}{money(LESSON_PRICE.single)}</strong>
                <span>{LESSON_PRICE.chapterLabel} {SITE.currency}{money(LESSON_PRICE.chapter)}</span>
              </p>
              <p className="muted" style={{ marginTop: 8 }}>
                國一 3-1、3-2 的第一段現在就能看。合購是每週週練加上這些週課；也可以只訂週練。
              </p>
              <div className="cta-row">
                <Link href="/preview" className="btn btn-ink">先看週課第一段</Link>
                <a href="#pricing" className="u">比較合購與單訂週練</a>
              </div>
            </div>
            <div className="grid-3" style={{ marginTop: 16 }}>
              <article className="card">
                <h3>4 段影片</h3>
                <p className="muted">觀念 3 段，進階 1 段。一堂講完一個單元，不把整章塞進一支長片。</p>
              </article>
              <article className="card">
                <h3>學生題本</h3>
                <p className="muted">看完就寫。題目跟著這一堂的觀念，不另開一套題。</p>
              </article>
              <article className="card">
                <h3>家長詳解</h3>
                <p className="muted">破題直覺、完整推導、常見陷阱。家長對得了答案，也看得出孩子卡在哪一步。</p>
              </article>
            </div>
          </div>
        </section>

        <section id="how" className="section" style={{ paddingTop: 0 }}>
          <div data-reveal className="wrap">
            <p className="kicker">怎麼進行</p>
            <h2 className="display">一週怎麼走完</h2>
            <p className="muted" style={{ maxWidth: 560 }}>
              題做完，答案在家長那份 PDF；老師用你填的三欄回饋（偏易／剛好／偏難）決定下一週要不要加碼或放慢。
            </p>
            <div className="grid-3" style={{ marginTop: 28 }}>
              {[
                [
                  "週一出題",
                  "依孩子年級、校內進度、應考目標與弱點單元出該週題本，把段考常錯的題型排進來。",
                ],
                ["孩子作答", "學生 PDF 可列印或平板作答。先讀本週觀念，提示寫在題下，不把解答混進去。"],
                ["家長對答＋回饋", "家長 PDF 含步驟拆解。填難度、完成度、卡關單元，三欄就夠。"],
              ].map(([t, d], i) => (
                <article className="card" key={t}>
                  <p className="kicker">0{i + 1}</p>
                  <h3>{t}</h3>
                  <p className="muted">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section ink-panel rules-panel">
          <div data-reveal className="wrap">
            <p className="kicker">出題之前</p>
            <h2 className="display">出題會看的四件事</h2>
            <p className="sub" style={{ maxWidth: 560 }}>
              訂閱時先填，之後可在家長後台改。
            </p>
            <div className="grid-2" style={{ marginTop: 28 }}>
              {[
                ["年級", "以國一到高三為主；小學、SAT Math 與 AMC 8／10／12 也收。題距與符號習慣跟著學制走。"],
                ["校內進度", "例如「翰林版二次函數剛結束，下一章指數對數」。"],
                ["應考目標", "自由填寫，例如跟上段考、會考、學測，或目前想把哪個單元寫穩。"],
                ["弱點單元", "三角恆等式、向量內積、一元二次、應用題列式……寫孩子真正卡住的名字。"],
              ].map(([t, d]) => (
                <article className="card" key={t}>
                  <h3>{t}</h3>
                  <p className="sub">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="samples" className="section">
          <div data-reveal className="wrap">
            <p className="kicker">題本試閱</p>
            <h2 className="display">每週兩份 PDF 長這樣</h2>
            <p className="muted" style={{ maxWidth: 580 }}>
              下圖是國中真實一週（{SAMPLE.unit}）；學測與 SAT 另有對應試閱。訂閱後會依孩子年級、校內進度與弱點單元調整，不是固定同一本。
            </p>
            <div className="sample-grid" style={{ marginTop: 28 }}>
              <figure className="sample-card">
                <div className="sample-frame">
                  <SampleImg kind="student" alt="寬數週練學生題本試閱頁：國一正負數與數線，本週觀念與練習題" />
                </div>
                <figcaption>
                  <strong>學生題本</strong>
                  <span className="muted">先讀本週觀念再作答；這份沒有答案</span>
                </figcaption>
              </figure>
              <figure className="sample-card">
                <div className="sample-frame sample-frame--tilt">
                  <SampleImg kind="parent" alt="寬數週練家長解答試閱頁：每題答案與步驟說明" />
                </div>
                <figcaption>
                  <strong>家長解答</strong>
                  <span className="muted">每題答案＋步驟拆解，對完再回饋難度</span>
                </figcaption>
              </figure>
            </div>
            <p className="muted" style={{ marginTop: 24 }}>依孩子年級選一份免費試閱：</p>
            <div className="cta-row sample-tracks">
              <Link href="/sample?track=jh&src=home-samples#get" className="u">
                國中試閱
              </Link>
              <Link href="/sample?track=gsat&src=home-samples#get" className="u">
                學測試閱
              </Link>
              <Link href="/sample?track=sat&src=home-samples#get" className="u">
                SAT 試閱
              </Link>
              <SocialDm />
            </div>
            <p style={{ marginTop: 16 }}>
              <Link href="/sample#grades" className="u">
                看小學、國一～國三、高一～高三、SAT Math、AMC 範例題本（實際題本依孩子需求客製）
              </Link>
            </p>
          </div>
        </section>

        <section id="path" className="section" style={{ paddingTop: 0 }}>
          <div data-reveal className="wrap">
            <p className="kicker">三步看懂適不適合</p>
            <h2 className="display">免費練習題 → 試閱 → 訂閱後客製</h2>
            <div className="path-steps">
              <div className="card">
                <span className="path-no">第 1 步</span>
                <strong className="display">免費練習題</strong>
                <span className="muted">依單元整理，卡在哪個單元就從那裡開始練，每份都有題目和逐步詳解。</span>
                <Link href="/units" className="u">依單元找練習題</Link>
                <Link href="/videos-practice" className="u">看完影片？用影片編號找題目</Link>
              </div>
              <div className="card">
                <span className="path-no">第 2 步</span>
                <strong className="display">一週試閱</strong>
                <span className="muted">留信箱下載學生題本＋家長解答，實際寫一週看看。</span>
                <Link href="/sample?track=jh" className="u">領題本試閱</Link>
              </div>
              <div className="card">
                <span className="path-no">第 3 步</span>
                <strong className="display">訂閱後客製</strong>
                <span className="muted">訂閱後，講義可依孩子需求（年級、版本、進度、程度、弱點）客製。</span>
                <Link href="/subscribe" className="u">看訂閱</Link>
                <Link href={previewHref("", "home")} className="u">看週課第一段</Link>
                <a href="#pricing" className="u">看方案與匯款方式</a>
              </div>
            </div>
            <p className="muted" style={{ marginTop: 16 }}>
              想先看老師怎麼講一個單元？<Link href="/preview" className="u">週課第一段現在就能看</Link>。
              高三準備學測？<Link href="/quiz" className="u">免費學測數學模擬測驗</Link>，數A、數B 各 10 題，交卷後看分數和弱點單元。
            </p>
          </div>
        </section>

        <section id="videos" className="section ink-panel">
          <div data-reveal className="wrap">
            <p className="kicker">畫圖一眼懂</p>
            <h2 className="display">看吳寬老師怎麼教</h2>
            <p className="sub" style={{ maxWidth: 600 }}>
              YouTube「{SOCIAL.youtubeName}」的短影片：一個觀念、一張圖。完整單元在週課，一堂四段，<Link href="/preview" className="u">先看第一段</Link>。週練的家長解答也照這個方式寫——先把觀念拆開，再算。
            </p>
            <div className="shorts-grid" style={{ marginTop: 28 }}>
              {SHORTS.map((v) => (
                <LiteYouTube key={v.id} id={v.id} title={v.title} note={v.note} />
              ))}
            </div>
            <p style={{ marginTop: 24 }}>
              <a className="btn btn-ghost" href={SOCIAL.youtubeChannelUrl} target="_blank" rel="noopener noreferrer">
                到 YouTube 看更多「畫圖一眼懂」
              </a>
            </p>
          </div>
        </section>

        <section id="teacher" className="section">
          <div data-reveal className="wrap" style={{ maxWidth: 720 }}>
            <p className="kicker">吳寬老師｜寬數</p>
            <h2 className="display">誰在出題</h2>
            <p className="muted" style={{ marginTop: 12 }}>
              陽明交大應用數學系畢業。現任國中數學教師，曾任菁英國際 SAT 數學老師，也是梭羅國際教育 AMC 競賽數學老師；Stanford OHS（史丹佛線上高中）官方授權監考官，並指導該校學生數學。週練是每週兩份
              PDF；週課是單元影片加題本與詳解。兩者都不提供 LINE 即時答題。
            </p>
            <p className="muted">學生案例：SAT 數學 660→750、精誠高中學測數學 11 級→分科 58 級、重考生躍升 6 級分、段考 50→80、學生錄取 MSU／PSU／OSU。更多經歷請看個人頁。</p>
            <p style={{ marginTop: 20 }}>
              <a className="btn btn-paper" href={SITE.oneOnOneUrl}>
                認識吳寬老師
              </a>
            </p>
          </div>
        </section>

        <section id="pricing" className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="kicker">方案</p>
            <h2 className="display">完整方案比較</h2>
            <p className="muted">
              國一到國三可以合購週練＋週課，也可以只訂週練。小學、高中、SAT、AMC 單訂週練。一位孩子一份。{PRICE_RULE}。第二個孩子再加一席。目前以匯款開通；轉帳證明寄到老師信箱，確認後開席。只想先買某一堂週課：單堂 {SITE.currency}{money(LESSON_PRICE.single)}，{LESSON_PRICE.chapterLabel} {SITE.currency}{money(LESSON_PRICE.chapter)}。
            </p>
            <div className="grid-2 offer-grid" style={{ marginTop: 28 }}>
              <article className="card offer-card offer-card--combo">
                <p className="kicker">{COMBO.gradesLabel}</p>
                <h3>{COMBO.name}</h3>
                <p className="price">
                  {SITE.currency}
                  {money(COMBO.monthly)}
                  <small> /月 · 每位孩子</small>
                </p>
                <p className="muted">
                  年繳 {SITE.currency}
                  {money(yearlyFromMonthly(COMBO.monthly))}（＝月費×10，省 2 個月）。
                </p>
                <ul className="offer-includes">
                  <li>每週依學校進度：學生題本＋完整家長解答</li>
                  <li>週課：每個單元 4 段影片（觀念 3 段＋進階 1 段）</li>
                  <li>學生題本與家長詳解：破題直覺、完整推導、常見陷阱</li>
                </ul>
                <p className="savings-note">
                  月繳一年 {SITE.currency}
                  {money(COMBO.monthly * 12)} → 年繳 {SITE.currency}
                  {money(yearlyFromMonthly(COMBO.monthly))}，省 {SITE.currency}
                  {money(COMBO.monthly * 12 - yearlyFromMonthly(COMBO.monthly))}
                </p>
                <div className="cta-row">
                  {full ? (
                    <Link href="/waitlist" className="btn btn-ink">登記候補</Link>
                  ) : (
                    <Link href={COMBO_HREF} className="btn btn-ink">
                      開始合購
                    </Link>
                  )}
                  <Link href="/preview" className="u">先看週課第一段</Link>
                </div>
              </article>
              <article className="card offer-card">
                <p className="kicker">各年級</p>
                <h3>單訂週練</h3>
                <p className="muted">每週依學校進度提供進度題本＋完整家長解答。不含週課影片。</p>
                <TierPrices />
                <p className="muted">年繳＝月費×10：{TIERED_YEARLY_TEXT}。要停用請寄信 {SITE.contactEmail}。</p>
                <p className="savings-note">
                  例如國中月繳一年 {SITE.currency}
                  {money(SITE.monthlyPrice * 12)} → 年繳 {SITE.currency}
                  {money(yearlyFromMonthly(SITE.monthlyPrice))}，省 {SITE.currency}
                  {money(SITE.monthlyPrice * 12 - yearlyFromMonthly(SITE.monthlyPrice))}
                </p>
                <div className="cta-row">
                  {full ? (
                    <Link href="/waitlist" className="btn btn-ink">登記候補</Link>
                  ) : (
                    <Link href="/login?next=/subscribe" className="btn btn-ink">
                      開始訂週練
                    </Link>
                  )}
                  <Link href="/sample?track=jh" className="u">免費領國中試閱</Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="faq" className="section faq">
          <div className="wrap">
            <p className="kicker">問答</p>
            <h2 className="display">常見問題</h2>
            {(
              [
                ["可以先看題本嗎？", "sample"],
                [
                  "週練和週課差在哪？",
                  "週練是每週依學校進度給的進度題本＋完整家長解答，用來把段考會考的題型寫穩。週課是把一個單元拆成 4 段影片（觀念 3 段＋進階 1 段），搭配學生題本與家長詳解，詳解寫破題直覺、完整推導和常見陷阱。公式背熟仍會丟分，多半是第一步沒被拆開；週課負責講清楚，週練負責每週練到穩。",
                ],
                [
                  "合購包含什麼？",
                  "週練＋週課合購適用國一～國三：月費 NT$" +
                    money(COMBO.monthly) +
                    "，年繳 NT$" +
                    money(yearlyFromMonthly(COMBO.monthly)) +
                    "（＝月費×10，省 2 個月）。每週有進度題本和完整家長解答，並包含目前開放的週課。小學、高中、SAT、AMC 請單訂週練。",
                ],
                ["可以只買一堂週課嗎？", "lesson"],
                [
                  "適合哪些年級？",
                  "以國一到高三為主（段考、會考、學測／分科）。小學、SAT Math 與 AMC 8／10／12 也可依程度排題，訂閱時選年級即可。",
                ],
                [
                  "有 LINE 或線上問答嗎？",
                  "週練和週課都是講義與影片，不提供 LINE 即時答題。想先問問題，可寄信 " +
                    SITE.contactEmail +
                    "，或到 IG " +
                    SOCIAL.handle +
                    " 或臉書粉專「" +
                    SOCIAL.facebookName +
                    "」私訊。",
                ],
                [
                  "為什麼要兩份 PDF？",
                  "學生題本避免一眼瞄到答案；家長對完之後才打開解答，並用三欄回饋告訴老師這週是偏易、剛好，還是偏難。",
                ],
                [
                  "會出 SAT 嗎？",
                  "會。訂閱時年級選 SAT Math（週練月費 NT$" + money(TIER_PRICES.sat.monthly) + "，一個月起），依你填的需求，老師製作客製題本：題目英文、解答中文講解，對準 Digital SAT。另有 Digital SAT 完整數學講義，是另外販售的一次性電子 PDF，不是週練訂閱（21 章＋2 套模考，電子 PDF，NT$" +
                    money(SAT_BOOK.price) +
                    "），第 1 章可免費試閱，購買請私訊「" +
                    SOCIAL.satKeyword +
                    "」。",
                ],
                ["匯款後多久開通？", "通常 1 個工作天內開通。請把轉帳證明寄到 " + SITE.contactEmail + "。"],
                [
                  "每週什麼時候出題？",
                  "通常每週一前後固定出題。開通後下一週起算；若當週已發布，開通後即可下載已發布週次。",
                ],
                ["怎麼停用？已匯款能退嗎？", "要停用請寄信即可。已匯款的當期不退，請開通前確認方案。"],
                ["第二個孩子怎麼訂？同帳號可以嗎？", "第二個孩子再訂一席。同一家長帳號可掛多名孩子。"],
                ["個資怎麼用？", "privacy"],
              ] as const
            ).map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                {a === "privacy" ? (
                  <p className="muted">
                    用途說明見{" "}
                    <Link href="/privacy" className="u">
                      隱私權政策
                    </Link>
                    。
                  </p>
                ) : a === "lesson" ? (
                  <p className="muted">
                    可以。單堂 {SITE.currency}{money(LESSON_PRICE.single)}。{LESSON_PRICE.chapterLabel} {SITE.currency}{money(LESSON_PRICE.chapter)}。想先看，到{" "}
                    <Link href="/preview" className="u">
                      週課試看
                    </Link>{" "}
                    看國一 3-1、3-2 的第一段，或私訊「週課」。
                  </p>
                ) : a === "sample" ? (
                  <p className="muted">
                    週練可以，不用登入。到{" "}
                    <Link href="/sample" className="u">
                      題本試閱頁
                    </Link>{" "}
                    直接下載一週的學生題本與家長解答；也可以到 IG {SOCIAL.handle} 或臉書粉專「{SOCIAL.facebookName}」私訊「
                    {SOCIAL.weeklyKeyword}」領試閱。週課第一段在{" "}
                    <Link href="/preview" className="u">
                      週課試看
                    </Link>
                    ，留下信箱就能看。
                  </p>
                ) : (
                  <p className="muted">{a}</p>
                )}
              </details>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap card final-cta">
            <Logo size={40} />
            <div style={{ flex: 1, minWidth: 220 }}>
              <h2 className="display" style={{ margin: 0, fontSize: 28 }}>
                先看會考課，或先看一週怎麼教
              </h2>
              <p className="muted" style={{ margin: "6px 0 0" }}>
                會考總複習已完成的集數，付款後馬上給。週課第一段現在就能看；週練試閱留個信箱就能下載。
              </p>
            </div>
            <div className="cta-row" style={{ marginTop: 0 }}>
              <Link href="/huikao" className="btn btn-ink">
                查看會考課
              </Link>
              <Link href="/preview" className="btn btn-steel">
                先看週課第一段
              </Link>
              <Link href="/sample?track=jh" className="btn btn-paper">
                免費看題本試閱
              </Link>
              <SocialDm compact />
            </div>
          </div>
        </section>

        <section id="other-products" className="section" style={{ paddingTop: 0 }} aria-labelledby="other-products-title">
          <div className="wrap">
            <p className="kicker">其他商品</p>
            <h2 id="other-products-title" className="display" style={{ fontSize: 24, margin: "0 0 8px" }}>SAT、學測也可以看</h2>
            <p className="muted" style={{ margin: 0 }}>下面是 SAT 講義與學測猜題卷，和會考課、國中週練、段考加強卷分開販售。</p>
          </div>
        </section>
        <section id="sat" className="section" style={{ paddingTop: 0 }}>
          <div className="wrap card sat-card">
            <div>
              <p className="kicker">另一份講義</p>
              <h2 className="display" style={{ fontSize: 26, margin: "6px 0 8px" }}>
                準備 Digital SAT？完整數學講義
              </h2>
              <p className="muted" style={{ margin: 0 }}>
                21 章觀念練習本＋解答本＋2 套模考與附錄，題目全部原創，英文原題搭配中文詳解。電子 PDF，NT${money(SAT_BOOK.price)}。講義是另外販售的一次性商品，和 SAT 週練每月 NT${money(TIER_PRICES.sat.monthly)} 是分開的。
                可以先<Link href="/sample?track=sat&src=home-sat#get">免費下載第 1 章試閱</Link>，或到 IG {SOCIAL.handle}、臉書粉專「{SOCIAL.facebookName}」私訊「{SOCIAL.satKeyword}」。
              </p>
            </div>
            <SocialDm keyword={SOCIAL.satKeyword} />
          </div>
        </section>

        <section id="gsat-mock" className="section" style={{ paddingTop: 0 }}>
          <div className="wrap card sat-card">
            <div>
              <p className="kicker">學測考前</p>
              <h2 className="display" style={{ fontSize: 22, margin: "6px 0 8px" }}>
                學測數學考前猜題卷
              </h2>
              <p className="muted" style={{ margin: 0 }}>
                數A、數B 各三回，依 111–115 學測的命題分布原創設計。
                <br />
                題型、題數、作答時間和正式考試相同，每回附完整詳解與答題卷。
                <br />
                加贈該科的命題分析報告，PDF 電子檔。
              </p>
            </div>
            <div className="dm-row">
              <a className="btn btn-paper" href="https://instagram.com/saber_math" target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
                IG 私訊詢問
                <span className="sr-only">（Instagram @saber_math，另開新分頁）</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Motion />
      <Footer />
    </>
  );
}
