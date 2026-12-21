import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { COMBO, SITE, TIER_PRICES, money } from "@/lib/config";
import { EXAM_CAMPAIGN } from "@/lib/exam-campaign";
import { GradePreview } from "./GradePreview";
import {
  FB_NAME,
  FB_URL,
  IG_HANDLE,
  IG_PAY,
  IG_PROFILE,
  SHEET_SIZES,
  SHOPEE_URL,
  sheetSrcSet,
} from "./grades";
import styles from "./exam-pack.module.css";

const DESCRIPTION =
  "吳寬老師依照各校第三次段考範圍精選偏難題。學生卷可試閱，家長詳解含破題直覺、完整推導、常見陷阱。單級 NT$99，國一到高二全套 NT$399。";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "第三次段考加強卷",
  description: DESCRIPTION,
  brand: { "@type": "Brand", name: "吳寬數學" },
  image: `${SITE.url}/og.png`,
  url: `${SITE.url}/exam-pack`,
  offers: [
    { "@type": "Offer", name: "單級（國一至高二）", price: "99", priceCurrency: "TWD", availability: "https://schema.org/InStock", url: `${SITE.url}/exam-pack#buy` },
    { "@type": "Offer", name: "全套（國一至高二 5 級）", price: "399", priceCurrency: "TWD", availability: "https://schema.org/InStock", url: `${SITE.url}/exam-pack#buy` },
    { "@type": "Offer", name: "學測考前猜題卷單科", price: "599", priceCurrency: "TWD", availability: "https://schema.org/InStock", url: `${SITE.url}/exam-pack?grade=h3#preview-tabs` },
    { "@type": "Offer", name: "學測考前猜題卷數A加數B", price: "1099", priceCurrency: "TWD", availability: "https://schema.org/InStock", url: `${SITE.url}/exam-pack?grade=h3#preview-tabs` },
  ],
};

export default function ExamPackPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet={sheetSrcSet("g7", "student", "avif")}
        imageSizes={SHEET_SIZES}
        fetchPriority="high"
      />
      <Header />
      <main id="main" className={styles.pad}>
        <section className={`hero ${styles.heroFill}`}>
          <div className="wrap">
            <p className="kicker">吳寬老師・段考前</p>
            <h1 className={`display ${styles.title}`}>第三次段考加強卷</h1>
            <p className={styles.heroLead}>
              依照各校第三次段考範圍精選最容易丟分的偏難題，附「破題直覺、完整推導、常見陷阱」三欄式家長詳解，讓孩子段考不再在同一種題目丟分。
            </p>
            <p className={styles.dates}>
              國中{EXAM_CAMPAIGN.ordinalLabel}
              {EXAM_CAMPAIGN.datesLabelJunior}，高中{EXAM_CAMPAIGN.datesLabelSenior}。實際範圍以學校公告為準。
            </p>
            <div className={styles.priceBar}>
              <div>
                <strong>NT$99</strong>
                <span>單級</span>
              </div>
              <div>
                <strong>NT$399</strong>
                <span>全套（國一～高二 5 級合購）</span>
              </div>
            </div>
            <div className={styles.actions}>
              <a className="btn btn-steel btn-lg" href="#buy">
                立即購買／詢問範圍
              </a>
              <a className="btn btn-ghost btn-lg" href="#preview-tabs">
                先看各年級試閱
              </a>
            </div>
          </div>
        </section>

        <section className={styles.band}>
          <div className="wrap">
            <div className={styles.includes}>
              <article className={styles.item}>
                <strong>偏難題精選</strong>
                <p className="muted">對準各校第三次段考範圍，挑最容易在同一種題目上丟分的題。</p>
              </article>
              <article className={styles.item}>
                <strong>學生卷</strong>
                <p className="muted">題目頁可先看。完整卷可列印，孩子自己作答。</p>
              </article>
              <article className={styles.item}>
                <strong>三欄式家長詳解</strong>
                <p className="muted">破題直覺、完整推導、常見陷阱。家長對得了答案，也看得出卡在哪一步。</p>
              </article>
            </div>
          </div>
        </section>

        <section id="preview-tabs" className={styles.preview}>
          <div className="wrap">
            <p className={styles.kicker}>免費試閱</p>
            <h2 className="display">先看各年級的題目與詳解</h2>
            <p className={styles.previewLead}>
              國一到高二各附一頁學生卷、一頁三欄式家長詳解。試閱圖已含浮水印「吳寬數學・試閱」，這頁不提供整份 PDF。高三請看學測考前猜題卷。
            </p>
            <GradePreview initialGrade="g7" initialSrc="" />
          </div>
        </section>

        <section id="buy" className={styles.buy}>
          <div className="wrap">
            <p className={styles.kicker}>購買與寄送</p>
            <h2 className="display">選電子檔，或到蝦皮買紙本</h2>
            <p className="muted" style={{ maxWidth: "40rem", marginTop: 0 }}>
              電子檔免運，確認入帳後寄 PDF。紙本由蝦皮賣場寄出。
            </p>
            <div className={styles.buyGrid}>
              <article className={styles.offer}>
                <p className={styles.kicker}>電子檔</p>
                <h3 className="display">電子檔 PDF（匯款寄送・免運）</h3>
                <p className={styles.priceLine}>
                  <strong>單級 NT$99</strong>
                  {" ／ "}
                  <strong>全套 NT$399</strong>
                </p>
                <p>
                  私訊 IG（<a className="u" href={IG_PROFILE} target="_blank" rel="noopener noreferrer">{IG_HANDLE}</a>）或 FB（<a className="u" href={FB_URL} target="_blank" rel="noopener noreferrer">{FB_NAME}</a>），告知孩子的年級與課本版本，並回覆「匯款」取得郵局帳號。匯款後傳末五碼，確認入帳即寄 PDF。
                </p>
                <ol className={styles.steps}>
                  <li>私訊時寫上年級與課本版本（南一、康軒、翰林或其他）。</li>
                  <li>回覆「匯款」，老師再提供郵局帳號。帳號不公開在這個網站上。</li>
                  <li>匯款後傳末五碼，確認入帳即寄出學生卷與家長詳解 PDF。</li>
                </ol>
                <div className={styles.payActions}>
                  <a className="btn btn-ink" href={IG_PAY} target="_blank" rel="noopener noreferrer">
                    私訊 IG {IG_HANDLE}
                    <span className="sr-only">（回覆匯款，另開新分頁）</span>
                  </a>
                  <a className="btn btn-paper" href={FB_URL} target="_blank" rel="noopener noreferrer">
                    私訊 FB {FB_NAME}
                    <span className="sr-only">（另開新分頁）</span>
                  </a>
                </div>
              </article>
              <article className={styles.offer}>
                <p className={styles.kicker}>紙本</p>
                <h3 className="display">紙本實體寄送（蝦皮賣場）</h3>
                <p>前往蝦皮賣場下單，並註明「下單前請先聊聊確認年級與版本」。運費與紙本售價以賣場頁面為準。</p>
                <div className={styles.payActions}>
                  <a className="btn btn-ink" href={SHOPEE_URL} target="_blank" rel="noopener noreferrer">
                    前往蝦皮賣場
                    <span className="sr-only">（另開新分頁）</span>
                  </a>
                </div>
              </article>
            </div>

            <article className={styles.seniorBuy}>
              <p className={styles.kicker}>高三</p>
              <h3 className="display">學測考前猜題卷（數A／數B 各三回）</h3>
              <p>
                高三不是這份段考加強卷。數A、數B 各三回，附完整詳解與重點分析。單科 NT$599，數A＋數B 合購 NT$1,099。私訊 IG 或 FB，回覆「匯款」購買電子檔；或至蝦皮賣場購買紙本。下單前請先聊聊確認年級與版本。
              </p>
              <div className={styles.payActions}>
                <a className="btn btn-steel" href={IG_PAY} target="_blank" rel="noopener noreferrer">
                  私訊 IG {IG_HANDLE}
                </a>
                <a className="btn btn-ghost" href={FB_URL} target="_blank" rel="noopener noreferrer">
                  私訊 FB {FB_NAME}
                </a>
                <a className="btn btn-ghost" href={SHOPEE_URL} target="_blank" rel="noopener noreferrer">
                  前往蝦皮賣場
                </a>
              </div>
            </article>

            <div className={`faq ${styles.faqBlock}`}>
              <h2 className="display">購買前先看</h2>
              <details>
                <summary>試閱和完整卷差在哪</summary>
                <p className="muted">試閱頁已印上浮水印「吳寬數學・試閱」。完整 PDF 在確認入帳後寄出，這頁不提供整份下載。</p>
              </details>
              <details>
                <summary>全套包含哪些年級</summary>
                <p className="muted">國一、國二、國三、高一、高二，共 5 級。高二為數A。高三請另看學測考前猜題卷。</p>
              </details>
              <details>
                <summary>怎麼對上學校的範圍</summary>
                <p className="muted">私訊時告知年級與課本版本。卷子依各校第三次段考常見範圍整理，實際範圍仍以學校公告為準。</p>
              </details>
            </div>
          </div>
        </section>

        <section className={styles.upgradeSection}>
          <div className="wrap">
            <div className={styles.upgrade}>
              <p className={styles.kicker}>週練＋週課</p>
              <h2 className="display">不只這一次段考，想每週穩穩顧好進度？</h2>
              <p>
                寬數週練＋週課：每週進度題本＋三欄式家長詳解＋單元講解影片。國中單訂週練每月 {SITE.currency}
                {money(TIER_PRICES.junior.monthly)}，週練＋週課合購每月 {SITE.currency}
                {money(COMBO.monthly)}。
              </p>
              <Link href="/preview?src=exam-pack" className="btn btn-steel btn-lg">
                看週練＋週課免費試看影片
              </Link>
            </div>
            <p className={styles.creds}>吳寬老師｜交大應數畢業｜現任國中數學教師｜曾任菁英國際 SAT 數學老師｜梭羅國際教育 AMC 競賽數學老師</p>
          </div>
        </section>
      </main>
      <div className={styles.sticky} data-exam-sticky="">
        <a className="btn btn-ink" href="#buy">
          立即購買／詢問範圍
        </a>
      </div>
      <Footer />
    </>
  );
}
