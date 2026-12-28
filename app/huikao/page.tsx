import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/config";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HuikaoMailForm } from "./HuikaoMailForm";
import { E01Player, E01Sheet } from "./E01Media";
import styles from "./huikao.module.css";

export const dynamic = "force-static";

const IG = "https://ig.me/m/saber_math?text=" + encodeURIComponent("會考課");
const SUMMARY = "全套 20 集（含題本、家長詳解、4 次小測、3 回模考）已全數完成，付款後一次交付。";
const E01_VIDEO = "/huikao-media/e01-8977ea9a.mp4";
const E01_POSTER = "/huikao-media/e01-poster-4af37129.webp";
const E01_STUDENT_PDF = "/huikao-media/e01-student-workbook-7c10ab0c.pdf";
const E01_PARENT_PDF = "/huikao-media/e01-parent-answers-b373fd29.pdf";

export const metadata: Metadata = {
  title: "國三會考數學系列課｜全套 20 集已全數完成｜寬數",
  description: "吳寬老師的國三會考數學系列課。全套 20 集（含題本、家長詳解、4 次小測、3 回模考）已全數完成，付款後一次交付。私訊「會考課」。",
  alternates: { canonical: "/huikao" },
  openGraph: {
    title: "國三會考數學系列課｜全套 20 集已全數完成｜寬數",
    description: "全套 20 集（含題本、家長詳解、4 次小測、3 回模考）已全數完成，付款後一次交付。私訊「會考課」。",
    url: "/huikao",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "國三會考數學系列課｜全套 20 集已全數完成｜寬數",
    description: "全套 20 集（含題本、家長詳解、4 次小測、3 回模考）已全數完成，付款後一次交付。私訊「會考課」。",
    images: [OG_IMAGE.url],
  },
};

const INCLUDES = [
  ["正片 8～12 分鐘", "一集講完一個重點。"],
  ["學生題本", "看完就寫。"],
  ["家長詳解", "每題有破題直覺、完整推導、常見陷阱。"],
] as const;

const GROUPS: { part: string; unit: string; note: string; items: { code: string; title: string }[] }[] = [
  {
    part: "第一部分",
    unit: "數與代數基礎",
    note: "已全數完成",
    items: [
      { code: "E01", title: "會考地圖與數感策略" },
      { code: "E02", title: "代數式化簡與因式分解常錯" },
      { code: "E03", title: "一元一次方程式與應用題畫線段" },
      { code: "E04", title: "二元一次聯立：代入／消去＋應用" },
      { code: "Q1", title: "階段小考（E01–E04）＋模考①" },
    ],
  },
  {
    part: "第二部分",
    unit: "不等式、根號、二次",
    note: "已全數完成",
    items: [
      { code: "E05", title: "不等式與數線（含交聯集陷阱）" },
      { code: "E06", title: "根號與二次方根：會考陷阱題（含畢氏）" },
      { code: "E07", title: "一元二次方程式三招" },
      { code: "E08", title: "二次函數與拋物線會考題" },
      { code: "Q2", title: "階段小考（E05–E08）＋模考②" },
    ],
  },
  {
    part: "第三部分",
    unit: "函數與幾何",
    note: "已全數完成",
    items: [
      { code: "E09", title: "二次函數應用：最大最小與圖形判讀" },
      { code: "E10", title: "直角坐標與線型函數" },
      { code: "E11", title: "比例式與相似形入門" },
      { code: "E12", title: "三角形全等與平行四邊形／特殊四邊形" },
      { code: "E13", title: "相似形＋輔助線（高頻畫法）" },
      { code: "Q3", title: "階段小考（E09–E13）" },
    ],
  },
  {
    part: "第四部分",
    unit: "圓、機率統計、素養",
    note: "已全數完成",
    items: [
      { code: "E14", title: "圓：圓心角、圓周角、切線" },
      { code: "E15", title: "幾何綜合：三角＋相似＋圓" },
      { code: "E16", title: "機率：樹狀圖與古典機率" },
      { code: "E17", title: "統計：平均／中位／盒狀與讀圖" },
      { code: "E18", title: "會考素養長文題拆解" },
      { code: "Q4", title: "階段小考（E14–E18）" },
    ],
  },
  {
    part: "第五部分",
    unit: "加碼單元",
    note: "已全數完成",
    items: [
      { code: "E19", title: "數列與級數（等差、等比）" },
      { code: "E20", title: "外心、內心、重心" },
      { code: "③", title: "模考③（範圍 E01–E20）＋讀書週曆" },
    ],
  },
];

export default function HuikaoWaitlistPage() {
  return (
    <>
      <Header />
      <main id="main" className={styles.pad}>
        <section className={`hero ${styles.heroFill}`}>
          <div className="wrap">
            <p className="kicker">國三會考數學</p>
            <h1 className={styles.fastTitle}>全套 20 集已全數完成</h1>
            <p className="lead">{SUMMARY}私訊就能開始看。</p>
            <div className={styles.actions}>
              <a className="btn btn-steel" href={IG} target="_blank" rel="noopener noreferrer">
                私訊吳寬老師「會考課」
              </a>
              <a className="btn btn-ghost" href="#e01">
                先看 E01
              </a>
              <a className="btn btn-ghost" href="#list">
                看目錄
              </a>
            </div>
          </div>
        </section>

        <section id="e01" className={`section ${styles.preview}`}>
          <div className="wrap">
            <p className="kicker">E01 試看</p>
            <h2 className="display">會考地圖與數感策略</h2>
            <p className={styles.previewLead}>正片、學生題本、三欄家長詳解都在這頁。不必等雲端權限，直接看教學怎麼寫。</p>
            <figure className={styles.stage}>
              <E01Player src={E01_VIDEO} poster={E01_POSTER} label="E01 會考地圖與數感策略" />
              <noscript>
                <video className={styles.player} controls playsInline preload="metadata" poster={E01_POSTER} width={1920} height={1080}>
                  <source src={E01_VIDEO} type="video/mp4" />
                </video>
              </noscript>
              <figcaption>正片約 7 分鐘。按播放即可看，手機直接在頁面上播放。</figcaption>
            </figure>
            <div className={styles.books}>
              <article className={styles.book}>
                <p className="kicker">學生題本</p>
                <h3 className="display">看完就寫</h3>
                <p className="muted">7 頁。課堂例題 3 題＋練習 12 題，從保 B、衝 A、A++ 到超越 A++ 分層練習。</p>
                <div className={styles.sheets}>
                  <E01Sheet stem="e01-student-p1-5f9fd5" alt="E01 學生題本第 1 頁，111–115 會考命題雷達與課堂例題 1、2" caption="第 1 頁・111–115 會考命題雷達＋課堂例題" />
                  <E01Sheet stem="e01-student-p2-73fd77" alt="E01 學生題本第 2 頁，例題 3 數線動點距離分類討論與非選擇題作答區" caption="第 2 頁・A++ 數線非選例題，附完整作答區" />
                </div>
                <div className={styles.bookActions}>
                  <a className="btn btn-ink" href={E01_STUDENT_PDF} target="_blank" rel="noopener noreferrer">
                    打開學生題本
                  </a>
                  <a className="btn btn-paper" href={E01_STUDENT_PDF} download="E01-學生題本.pdf">
                    下載學生題本
                  </a>
                </div>
              </article>
              <article className={styles.book}>
                <p className="kicker">家長詳解</p>
                <h3 className="display">三欄寫清楚</h3>
                <p className="muted">7 頁。每一題分成破題直覺、完整推導、常見陷阱，另附會考定位與錯選分析。</p>
                <div className={styles.sheets}>
                  <E01Sheet stem="e01-parent-p3-799d83" alt="E01 家長詳解第 3 頁，第 3～5 題詳解，每題分成破題直覺、完整推導、常見陷阱" caption="第 3 頁・每題分成破題直覺、完整推導、常見陷阱" />
                  <E01Sheet stem="e01-parent-p1-ac207a" alt="E01 家長詳解第 1 頁，課堂例題 1～3 詳解，含破題直覺、完整推導與常見陷阱" caption="第 1 頁・課堂例題詳解，破題直覺、完整推導、常見陷阱" />
                </div>
                <div className={styles.bookActions}>
                  <a className="btn btn-ink" href={E01_PARENT_PDF} target="_blank" rel="noopener noreferrer">
                    打開家長詳解
                  </a>
                  <a className="btn btn-paper" href={E01_PARENT_PDF} download="E01-家長詳解.pdf">
                    下載家長詳解
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className={`section ${styles.defer}`} style={{ paddingBottom: 8 }}>
          <div className="wrap">
            <p className="kicker">每一集都有</p>
            <h2 className="display">正片、題本、詳解</h2>
            <div className={styles.includes}>
              {INCLUDES.map(([title, body]) => (
                <article key={title} className={styles.item}>
                  <strong>{title}</strong>
                  <p className="muted" style={{ margin: 0 }}>
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`section ${styles.defer}`} id="list" style={{ paddingTop: 28 }}>
          <div className="wrap">
            <p className="kicker">目錄</p>
            <h2 className="display">全套怎麼排</h2>
            <p className="muted">{SUMMARY}</p>
            {GROUPS.map((g) => (
              <div key={g.part} className={styles.group}>
                <h3 className="display">
                  {g.part}　{g.unit}
                  <span className={styles.note}>{g.note}</span>
                </h3>
                {g.items.map((item) => (
                  <div key={item.code} className={styles.row}>
                    <span className={styles.code}>{item.code}</span>
                    <span className={styles.title}>{item.title}</span>
                    <span className={styles.live}>已全數完成</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className={`section ${styles.defer}`} style={{ paddingTop: 12 }}>
          <div className="wrap">
            <div className={styles.teacher}>
              <p className="kicker">老師</p>
              <h2 className="display" style={{ margin: "8px 0 0" }}>
                吳寬老師
              </h2>
              <p>交大應數畢業｜現任國中數學教師｜曾任菁英國際 SAT 數學老師｜梭羅國際教育 AMC 競賽數學老師</p>
            </div>

            <div className="faq" style={{ marginTop: 28 }}>
              <p className="kicker">先問清楚</p>
              <h2 className="display">怎麼開始</h2>
              <details>
                <summary>怎麼交付</summary>
                <p className="muted">全套 20 集（含題本、家長詳解、4 次小測、3 回模考）已全數完成。付款後一次交付：私訊「會考課」之後，雲端資料夾分享到你的信箱。</p>
              </details>
              <details>
                <summary>課程是否已完成</summary>
                <p className="muted">全套 20 集（含題本、家長詳解、4 次小測、3 回模考）已全數完成，付款後一次交付。</p>
              </details>
              <details>
                <summary>適合誰</summary>
                <p className="muted">國三，準備會考。想把基礎寫穩，再往衝 A、A++ 拉的學生和家長。</p>
              </details>
            </div>

            <HuikaoMail />

            <div className={styles.bottom}>
              <h2 className="display" style={{ marginTop: 0 }}>
                現在就開始
              </h2>
              <p>{SUMMARY}</p>
              <a className="btn btn-steel" href={IG} target="_blank" rel="noopener noreferrer">
                私訊吳寬老師「會考課」
              </a>
            </div>
          </div>
        </section>
      </main>
      <div className={styles.sticky}>
        <a className="btn btn-ink" href={IG} target="_blank" rel="noopener noreferrer">
          私訊吳寬老師「會考課」
        </a>
      </div>
      <Footer />
    </>
  );
}

function HuikaoMail() {
  return (
    <div id="mail" style={{ marginTop: 36 }}>
      <p className="kicker">信箱</p>
      <h2 className="display">想先留下信箱</h2>
      <p className="muted">主路是私訊。留下信箱後，老師會用這個信箱聯絡你。</p>
      <Suspense fallback={null}>
        <HuikaoMailForm />
      </Suspense>
    </div>
  );
}
