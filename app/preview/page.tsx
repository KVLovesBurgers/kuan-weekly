import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PreviewCover } from "@/components/PreviewCover";
import { TrackView } from "@/components/Tracking";
import { LESSON_PREVIEWS } from "@/lib/lesson-preview";
import { OpenLessons } from "@/components/OpenLessons";
import { COMBO, LESSON_PRICE, OG_IMAGE, SITE, money, yearlyFromMonthly } from "@/lib/config";
import styles from "./preview.module.css";

export const metadata: Metadata = {
  title: "週課試看第一段｜寬數週練＋週課",
  description: "吳寬老師的週課，一堂 4 段影片（觀念 3 段＋進階 1 段），加上學生題本和家長詳解。留下電子信箱，先看第一段。",
  alternates: { canonical: "/preview" },
  openGraph: {
    title: "週課試看第一段｜寬數週練＋週課",
    description: "留下電子信箱，先看吳寬老師週課的第一段。",
    url: "/preview",
    siteName: SITE.offering,
    locale: "zh_TW",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "週課試看第一段｜寬數週練＋週課",
    description: "留下電子信箱，先看吳寬老師週課的第一段。",
    images: [OG_IMAGE.url],
  },
};

export const dynamic = "force-static";

const INCLUDES = [
  ["4 段影片", "觀念 3 段，進階 1 段。先看第 1 段，就知道這一堂怎麼走。"],
  ["學生題本", "看完拿去寫。題目跟著影片的觀念，不另開一個體系。"],
  ["家長詳解", "破題直覺、完整推導、常見陷阱。家長對得了答案。"],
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
              吳寬老師的週課，把一個單元拆成 4 段影片：觀念 3 段，進階 1 段。學生題本和家長詳解跟著走。公式會背、題目一轉還是停住，多半是第一步沒被拆開。現在留下信箱，先看第 1 段。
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
            <div className="card" style={{ marginTop: 28 }}>
              <h2 className="display" style={{ fontSize: 26, marginTop: 0 }}>目前開放單元</h2>
              <p className="muted" style={{ marginTop: 0 }}>
                上面可以先看第一段。週課目前開放的範圍如下。
              </p>
              <OpenLessons />
              <p className="lesson-shop">
                <strong>單堂 {SITE.currency}{money(LESSON_PRICE.single)}</strong>
                <span>{LESSON_PRICE.chapterLabel} {SITE.currency}{money(LESSON_PRICE.chapter)}</span>
              </p>
              <p className="muted">
                國一～國三合購週練＋週課，月費 {SITE.currency}{money(COMBO.monthly)}，年繳 {SITE.currency}{money(yearlyFromMonthly(COMBO.monthly))}（＝月費×10，省 2 個月）。也可以只訂週練。
              </p>
              <p style={{ marginBottom: 0 }}>
                <Link href="/#pricing" className="u">看合購與單訂週練</Link>
              </p>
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
