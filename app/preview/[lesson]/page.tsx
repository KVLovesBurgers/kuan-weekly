import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PreviewLeadForm } from "@/components/PreviewLeadForm";
import { TrackView } from "@/components/Tracking";
import { LESSON_PREVIEWS, lessonBySlug } from "@/lib/lesson-preview";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LESSON_PREVIEWS.map((l) => ({ lesson: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lesson: string }> }): Promise<Metadata> {
  const item = lessonBySlug((await params).lesson);
  if (!item) return {};
  return {
    title: `${item.title}｜週課試看第一段｜寬數週練`,
    description: `留下電子信箱，看吳寬老師「${item.title}」的第一段。`,
    alternates: { canonical: `/preview/${item.slug}` },
    openGraph: {
      title: `${item.title}｜週課試看第一段`,
      description: `留下電子信箱，看吳寬老師這一堂的第一段。`,
      url: `/preview/${item.slug}`,
      siteName: "寬數週練",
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
      <main id="main" className="section">
        <div className="wrap" style={{ maxWidth: 720 }}>
          <p className="kicker">
            <Link href="/preview" className="u">
              週課試看
            </Link>
            {" · "}
            {item.gradeLabel} {item.code}
          </p>
          <h1 className="display" style={{ fontSize: "clamp(30px, 5vw, 42px)", margin: "8px 0 12px" }}>
            {item.unit}
          </h1>
          <p className="muted">
            {item.title}。留下電子信箱，看這一堂的第一段（約 {item.minutes} 分鐘）。看完若想了解週練＋週課合購，私訊吳寬老師「週課」。
          </p>
          <img
            className="preview-poster"
            src={item.poster}
            alt={`${item.title}第一段封面`}
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
          />
          <p style={{ marginTop: 16 }}>
            <Link href={`/preview/${item.slug}/watch`} className="u">
              已經留過信箱，直接看
            </Link>
          </p>
          <Suspense fallback={<p className="muted">表單載入中。</p>}>
            <PreviewLeadForm lesson={item.slug} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
