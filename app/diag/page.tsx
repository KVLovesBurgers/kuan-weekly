import type { Metadata } from "next";
import { Suspense } from "react";
import "katex/dist/katex.min.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TrackView } from "@/components/Tracking";
import { DiagClient, type DiagSetView } from "@/components/DiagClient";
import { tex } from "@/components/UnitLesson";
import { DIAG_SETS, diagQuestions, hasDiagPacks } from "@/lib/diag";
import { EXAM_CAMPAIGN } from "@/lib/exam-campaign";

const TITLE = EXAM_CAMPAIGN.diagMetaTitlePending;
const DESC = EXAM_CAMPAIGN.diagMetaDescPending;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/diag" },
  openGraph: { title: TITLE, description: DESC, url: "https://kuan-weekly.vercel.app/diag", type: "website", images: [{ url: "/og.png", width: 1280, height: 720, alt: "寬數週練｜段考弱點檢測" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
};

export const dynamic = "force-static";

export default function DiagPage() {
  const sets: DiagSetView[] = DIAG_SETS.map((s) => ({
    id: s.id,
    level: s.level,
    label: s.label,
    scope: s.scope,
    hasPacks: hasDiagPacks(s.id),
    questions: diagQuestions(s.id).map((q) => ({ id: q.id, unit: q.unit, stem: tex(q.stem), options: q.options.map(tex) })),
  }));
  return (
    <>
      <Header />
      <Suspense fallback={null}>
        <TrackView kind="diag_view" />
      </Suspense>
      <main id="main" className="section">
        <div className="wrap quiz-wrap">
          <DiagClient sets={sets} />
        </div>
      </main>
      <Footer />
    </>
  );
}
