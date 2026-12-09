import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PreviewCta, PreviewPlayer } from "@/components/PreviewWatch";
import { lessonBySlug } from "@/lib/lesson-preview";
import { previewFileFor } from "@/lib/lesson-preview-files";
import { PREVIEW_COOKIE, readPreviewCookie } from "@/lib/preview-cookie";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lesson: string }> }): Promise<Metadata> {
  const item = lessonBySlug((await params).lesson);
  if (!item) return {};
  return {
    title: `${item.title}｜第一段｜寬數週練`,
    description: `吳寬老師「${item.title}」的第一段。`,
    robots: { index: false, follow: false },
  };
}

export default async function PreviewWatchPage({ params }: { params: Promise<{ lesson: string }> }) {
  const item = lessonBySlug((await params).lesson);
  if (!item) notFound();
  const file = previewFileFor(item.slug);
  if (!file) notFound();
  const jar = await cookies();
  const session = await readPreviewCookie(jar.get(PREVIEW_COOKIE)?.value);
  if (!session) redirect(`/preview/${item.slug}?need=email#get`);

  return (
    <>
      <Header />
      <main id="main" className="section">
        <div className="wrap" style={{ maxWidth: 880 }}>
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
          <p className="muted">第一段，約 {item.minutes} 分鐘。按播放才會開始下載。</p>
          <PreviewPlayer src={`/preview-media/${file}`} poster={item.poster} title={`${item.title}第一段`} />
          <Suspense fallback={null}>
            <PreviewCta lesson={item.slug} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
