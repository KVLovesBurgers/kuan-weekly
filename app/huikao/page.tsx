import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { joinHuikaoWaitlist } from "@/app/actions/parent";
import styles from "./huikao.module.css";

export const dynamic = "force-dynamic";

const IG = "https://ig.me/m/saber_math?text=" + encodeURIComponent("會考課");

export const metadata: Metadata = {
  title: "國三會考數學系列課｜早鳥開放中｜寬數",
  description: "吳寬老師的國三會考數學，全套 20 集早鳥開放中。已上線的集數現在就能看，其餘在 2027 年 1 月 18 日前補齊。私訊「會考課」。",
  alternates: { canonical: "/huikao" },
};

const INCLUDES = [
  ["B／A／A++", "每一集都有三級例題，以衝 A 為主。"],
  ["分級隨堂題", "例題講完立刻寫，程度分開。"],
  ["小測", "一集收得住，不是只看影片。"],
  ["模考", "兩套模考已上線，照會考的節奏寫。"],
  ["家長詳解", "步驟寫給家長看，對答案不用先會數學。"],
] as const;

const GROUPS: { unit: string; items: { code: string; title: string; live: boolean }[] }[] = [
  {
    unit: "數與式",
    items: [
      { code: "E01", title: "正負數與數線", live: true },
      { code: "E02", title: "四則運算與指數", live: true },
      { code: "E03", title: "科學記號", live: true },
    ],
  },
  {
    unit: "方程式與比例",
    items: [
      { code: "E04", title: "一元一次方程式", live: true },
      { code: "E05", title: "二元一次聯立方程式", live: true },
      { code: "E06", title: "比例與線型函數", live: true },
      { code: "E07", title: "不等式", live: true },
    ],
  },
  {
    unit: "多項式與二次",
    items: [
      { code: "E08", title: "因式分解", live: true },
      { code: "E09", title: "一元二次方程式", live: true },
      { code: "E10", title: "函數圖形", live: true },
    ],
  },
  {
    unit: "幾何",
    items: [
      { code: "E11", title: "三角形與全等", live: false },
      { code: "E12", title: "平行與四邊形", live: false },
      { code: "E13", title: "畢氏定理", live: false },
      { code: "E14", title: "相似形", live: false },
      { code: "E15", title: "圓", live: false },
      { code: "E16", title: "立體圖形", live: false },
    ],
  },
  {
    unit: "統計、機率與總整理",
    items: [
      { code: "E17", title: "統計圖表", live: false },
      { code: "E18", title: "機率", live: false },
      { code: "E19", title: "數列", live: false },
      { code: "E20", title: "會考綜合", live: false },
    ],
  },
  {
    unit: "模考",
    items: [
      { code: "Q1", title: "模考①", live: true },
      { code: "Q2", title: "模考②", live: true },
    ],
  },
];

export default async function HuikaoWaitlistPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const src = sp.src ?? "";
  return (
    <>
      <Header />
      <main id="main" className={styles.pad}>
        <section className="hero">
          <div className="wrap">
            <p className="kicker">國三會考數學</p>
            <h1 className="display">早鳥開放中</h1>
            <p className="lead">
              全套 20 集。會考範圍一次排完，以衝 A 為主，保 B 到 A++ 都有題。E01 到 E10，加上兩套模考，現在就能看。其餘 1 月 18 日前補齊。
            </p>
            <div className={styles.actions}>
              <a className="btn btn-steel" href={IG} target="_blank" rel="noopener noreferrer">
                私訊吳寬老師「會考課」
              </a>
              <a className="btn btn-ghost" href="#list">
                看 20 集目錄
              </a>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingBottom: 24 }}>
          <div className="wrap">
            <p className="kicker">每一集都有</p>
            <h2 className="display">不是只看一段影片</h2>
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

        <section className="section" id="list" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <p className="kicker">目錄</p>
            <h2 className="display">20 集，外加 2 套模考</h2>
            <p className="muted">已上線的，私訊就能開始。還沒上的，1/18 前補齊。</p>
            {GROUPS.map((g) => (
              <div key={g.unit} className={styles.group}>
                <h3 className="display">{g.unit}</h3>
                {g.items.map((item) => (
                  <div key={item.code} className={styles.row}>
                    <span className={styles.code}>{item.code}</span>
                    <span className={styles.title}>{item.title}</span>
                    <span className={item.live ? styles.live : styles.soon}>{item.live ? "已上線" : "1/18 前補齊"}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 12 }}>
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
              <details open>
                <summary>怎麼交付</summary>
                <p className="muted">私訊「會考課」之後，雲端資料夾分享到你的信箱。</p>
              </details>
              <details>
                <summary>還沒完成的集數</summary>
                <p className="muted">E11 到 E20 在 2027 年 1 月 18 日前補齊，不另收費。</p>
              </details>
              <details>
                <summary>適合誰</summary>
                <p className="muted">國三，準備會考。想把保 B 的題寫穩，再往衝 A、A++ 拉的學生。家長要看得懂詳解的，也適合。</p>
              </details>
            </div>

            <div id="mail" style={{ marginTop: 36 }}>
              <p className="kicker">信箱</p>
              <h2 className="display">想先收到更新，留下信箱</h2>
              <p className="muted">主路是私訊。信箱用來通知新的一集，不需要付款。</p>
              {sp.ok ? <p className="banner ok">已留下信箱。有更新會通知你。</p> : null}
              {sp.error ? <p className="banner warn">{sp.error}</p> : null}
              <form action={joinHuikaoWaitlist} className={`form card ${styles.formWrap}`}>
                <input type="hidden" name="src" value={src} />
                <label htmlFor="hk_email">電子信箱</label>
                <input id="hk_email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
                <label htmlFor="hk_grade">孩子年級</label>
                <select id="hk_grade" name="grade" defaultValue="國三">
                  <option>國三</option>
                  <option>國二</option>
                  <option>國一</option>
                  <option>其他</option>
                </select>
                <label htmlFor="hk_note">最想加強的單元（選填）</label>
                <textarea id="hk_note" name="note" placeholder="例如：二次函數、圓、應用題" />
                <button className="btn btn-paper" type="submit">
                  留下信箱
                </button>
              </form>
            </div>

            <div className={styles.bottom}>
              <h2 className="display" style={{ marginTop: 0 }}>
                現在就開始
              </h2>
              <p>私訊吳寬老師「會考課」。已上線的集數立刻看，其餘 1 月 18 日前補齊。</p>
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
