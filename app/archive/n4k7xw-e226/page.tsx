import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SOCIAL } from "@/lib/config";
import {
  ARCHIVE_EXAM2_PATH,
  EXAM2_2026_PACK,
  EXAM2_2026_TRIAL_UNITS,
  packMailtoHrefExam2,
} from "@/lib/archive/exam2-2026/copy";

export const dynamic = "force-static";

export default function ArchiveExam2Page() {
  const p = EXAM2_2026_PACK;
  return (
    <>
      <main id="main">
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <p className="kicker">封存頁・不對外宣傳</p>
            <h1 className="display" style={{ fontSize: 28, margin: "0 0 8px" }}>2026 第二次段考封存</h1>
            <p className="muted">此頁保留第二次段考加強卷文案、試閱單元與弱點檢測題目，供明年取用。不列入選單與 sitemap。</p>
          </div>
        </section>
        <section id="exam-pack" className="exam-band" aria-label={p.ariaLabel}>
          <div className="wrap">
            <div className="exam-card">
              <div>
                <p className="kicker">{p.kicker}</p>
                <h2 className="exam-card-h display">{p.title}</h2>
                <p className="sub">{p.sub}</p>
                <p className="exam-card-price"><strong>{p.price}</strong>・<strong>{p.priceSet}</strong></p>
              </div>
              <div className="exam-card-cta">
                <a className="btn btn-steel btn-lg" href={SOCIAL.instagramUrl} target="_blank" rel="noopener">私訊 IG {SOCIAL.handle}</a>
                <a className="btn btn-ghost" href={SOCIAL.facebookUrl} target="_blank" rel="noopener">私訊 FB {SOCIAL.facebookName}</a>
                <a className="btn btn-ghost" href={packMailtoHrefExam2}>Email 告知年級或全套</a>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <h2 className="display" style={{ fontSize: 24 }}>試閱單元（第二次段考範圍）</h2>
            <ul className="muted" style={{ lineHeight: 1.8 }}>
              {EXAM2_2026_TRIAL_UNITS.map((u) => (
                <li key={u.id}>{u.label}：{u.unit}（學生 {u.studentPages} 頁、家長 {u.parentPages} 頁）</li>
              ))}
            </ul>
            <p style={{ marginTop: 20 }}>
              <Link className="btn btn-ink" href={`${ARCHIVE_EXAM2_PATH}/diag`}>做第二次段考弱點檢測</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
