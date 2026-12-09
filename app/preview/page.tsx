import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TrackView } from "@/components/Tracking";
import { LESSON_PREVIEWS } from "@/lib/lesson-preview";

export const metadata: Metadata = {
  title: "週課試看第一段｜寬數週練",
  description: "吳寬老師的週課可以先看第一段。留下電子信箱就能看。目前有國一 3-1 以符號列式與運算、國一 3-2 一元一次方程式。",
  alternates: { canonical: "/preview" },
  openGraph: {
    title: "週課試看第一段｜寬數週練",
    description: "留下電子信箱，看吳寬老師週課的第一段。",
    url: "/preview",
    siteName: "寬數週練",
    locale: "zh_TW",
    type: "website",
  },
};

export const dynamic = "force-static";

export default function PreviewIndexPage() {
  return (
    <>
      <Header />
      <Suspense fallback={null}>
        <TrackView kind="preview_view" target="index" />
      </Suspense>
      <main id="main" className="section">
        <div className="wrap" style={{ maxWidth: 880 }}>
          <p className="kicker">週課試看</p>
          <h1 className="display" style={{ fontSize: "clamp(32px, 5vw, 44px)", margin: "8px 0 12px" }}>
            先看第一段
          </h1>
          <p className="muted" style={{ maxWidth: 640 }}>
            吳寬老師的週課，每一堂可以先看第一段。留下電子信箱就能看。
          </p>
          <div className="preview-list">
            {LESSON_PREVIEWS.map((l, i) => (
              <Link key={l.slug} href={`/preview/${l.slug}`} className="card preview-card">
                <img
                  className="preview-poster"
                  src={l.poster}
                  alt=""
                  width={1280}
                  height={720}
                  decoding="async"
                  fetchPriority={i === 0 ? "high" : "low"}
                  loading={i === 0 ? "eager" : "lazy"}
                />
                <span className="kicker">
                  {l.gradeLabel} {l.code}
                </span>
                <strong className="display" style={{ fontSize: 22 }}>
                  {l.unit}
                </strong>
                <span className="muted">第一段，約 {l.minutes} 分鐘</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
