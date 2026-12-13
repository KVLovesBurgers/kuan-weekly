import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PreviewCover } from "@/components/PreviewCover";
import { PreviewLeadForm } from "@/components/PreviewLeadForm";
import { TrackView } from "@/components/Tracking";
import { LESSON_PREVIEWS, lessonBySlug } from "@/lib/lesson-preview";
import styles from "../preview.module.css";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LESSON_PREVIEWS.map((l) => ({ lesson: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lesson: string }> }): Promise<Metadata> {
  const item = lessonBySlug((await params).lesson);
  if (!item) return {};
  return {
    title: `${item.title}｜週課試看第一段｜寬數週練＋週課`,
    description: `留下電子信箱，看吳寬老師「${item.title}」的第一段。整堂是 4 段影片，加上學生題本和家長詳解。`,
    alternates: { canonical: `/preview/${item.slug}` },
    openGraph: {
      title: `${item.title}｜週課試看第一段`,
      description: "留下電子信箱，先看第一段。",
      url: `/preview/${item.slug}`,
      siteName: "寬數週練＋週課",
      locale: "zh_TW",
      type: "website",
      images: [{ url: item.poster, width: 1280, height: 720, alt: item.title }],
    },
  };
}

export default async function PreviewLessonPage({ params }: { params: Promise<{ lesson: string }> }) {
  const item = lessonBySlug((await params).lesson);
  if (!item) notFound();
  return (
    <>
      <Header />
      <Suspense fallback={null}>
        <TrackView kind="preview_view" target={item.slug} />
      </Suspense>
      <main id="main">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className={styles.copy}>
              <p className="kicker">
                <Link href="/preview">週課</Link>
                {" · "}
                {item.gradeLabel} {item.code}
              </p>
              <h1 className="display">{item.unit}</h1>
              <p className="lead">
                這一堂是 4 段影片，加上學生題本和家長詳解。先看第 1 段，約 {item.minutes} 分鐘。吳寬老師把觀念拆開，看完就知道這一堂怎麼教。
              </p>
              <div className={styles.actions}>
                <a className="btn btn-steel" href="#get">
                  留下信箱，看第一段
                </a>
                <Link className="btn btn-ghost" href={`/preview/${item.slug}/watch`}>
                  已經留過信箱
                </Link>
              </div>
            </div>
            <div className={styles.media}>
              <PreviewCover
                src={item.poster}
                alt={`${item.title}第一段封面`}
                href="#get"
                label="留下信箱，看第一段"
                priority
              />
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <p className="kicker">這一堂有什麼</p>
            <h2 className="display">4 段影片，題本跟著走</h2>
            <div className={styles.points}>
              <article className={styles.point}>
                <strong>4 段影片</strong>
                <p className="muted" style={{ margin: 0 }}>
                  第 1 段現在就能看。後面三段把同一單元講完。
                </p>
              </article>
              <article className={styles.point}>
                <strong>學生題本</strong>
                <p className="muted" style={{ margin: 0 }}>
                  看完自己寫。題目對準這一堂的觀念。
                </p>
              </article>
              <article className={styles.point}>
                <strong>家長詳解</strong>
                <p className="muted" style={{ margin: 0 }}>
                  步驟和常見錯誤都在解答裡，對答案不用先會數學。
                </p>
              </article>
            </div>
            <div style={{ marginTop: 36, maxWidth: 560 }}>
              <Suspense fallback={<p className="muted">表單載入中。</p>}>
                <PreviewLeadForm lesson={item.slug} />
              </Suspense>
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
