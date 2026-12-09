import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PreviewCover } from "@/components/PreviewCover";
import { TrackView } from "@/components/Tracking";
import { LESSON_PREVIEWS } from "@/lib/lesson-preview";
import styles from "./preview.module.css";

export const metadata: Metadata = {
  title: "週課試看第一段｜寬數週練",
  description: "吳寬老師的週課，一堂 4 段影片，加上學生題本和家長詳解。留下電子信箱，先看第一段。",
  alternates: { canonical: "/preview" },
  openGraph: {
    title: "週課試看第一段｜寬數週練",
    description: "留下電子信箱，先看吳寬老師週課的第一段。",
    url: "/preview",
    siteName: "寬數週練",
    locale: "zh_TW",
    type: "website",
  },
};

export const dynamic = "force-static";

const INCLUDES = [
  ["4 段影片", "一個單元拆開講。先看第 1 段，就知道這一堂怎麼走。"],
  ["學生題本", "看完拿去寫。題目跟著影片的觀念，不另開一個體系。"],
  ["家長詳解", "步驟和常見錯誤寫在解答裡，家長對得了答案。"],
] as const;

export default function PreviewIndexPage() {
  return (
    <>
      <Header />
      <Suspense fallback={null}>
        <TrackView kind="preview_view" target="index" />
      </Suspense>
      <main id="main">
        <section className="hero">
          <div className="wrap">
            <p className="kicker">週課</p>
            <h1 className="display">先看第一段</h1>
            <p className="lead">
              吳寬老師的週課，一堂就是 4 段影片，把一個單元講到會寫。學生題本和家長詳解跟著走。現在留下信箱，先看第 1 段。
            </p>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className={styles.catalog}>
              {LESSON_PREVIEWS.map((l, i) => (
                <Link key={l.slug} href={`/preview/${l.slug}`} className={styles.lesson}>
                  <PreviewCover
                    src={l.poster}
                    alt={`${l.title}第一段封面`}
                    label={`看${l.title}第一段`}
                    priority={i === 0}
                  />
                  <p className="kicker" style={{ margin: "4px 8px 0" }}>
                    {l.gradeLabel} {l.code}
                  </p>
                  <h2 className="display">{l.unit}</h2>
                  <p className={styles.pack}>4 段影片＋學生題本＋家長詳解</p>
                  <p className={`muted ${styles.mins}`}>第一段，約 {l.minutes} 分鐘</p>
                  <span className="btn btn-ink">看第一段</span>
                </Link>
              ))}
            </div>
            <div className={styles.points} style={{ marginTop: 28 }}>
              {INCLUDES.map(([title, body]) => (
                <article key={title} className={styles.point}>
                  <strong>{title}</strong>
                  <p className="muted" style={{ margin: 0 }}>
                    {body}
                  </p>
                </article>
              ))}
            </div>
            <p className={styles.creds}>
              吳寬老師｜交大應數畢業｜現任國中數學教師｜曾任菁英國際 SAT 數學老師｜梭羅國際教育 AMC 競賽數學老師
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
