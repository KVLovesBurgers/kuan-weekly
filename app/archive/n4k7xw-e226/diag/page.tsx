import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import { Footer } from "@/components/Footer";
import { ArchiveDiagClient } from "@/components/ArchiveDiagClient";
import type { DiagSetView } from "@/components/DiagClient";
import { tex } from "@/components/UnitLesson";
import { exam2DiagQuestions, EXAM2_DIAG_SETS } from "@/lib/archive/exam2-2026/diag";

export const metadata: Metadata = {
  title: "封存｜2026 第二次段考弱點檢測",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export const dynamic = "force-static";

export default function ArchiveExam2DiagPage() {
  const sets: DiagSetView[] = EXAM2_DIAG_SETS.map((s) => ({
    id: s.id,
    level: s.level,
    label: s.label,
    scope: s.scope,
    hasPacks: false,
    questions: exam2DiagQuestions(s.id).map((q) => ({ id: q.id, unit: q.unit, stem: tex(q.stem), options: q.options.map(tex) })),
  }));
  return (
    <>
      <main id="main" className="section">
        <div className="wrap quiz-wrap">
          <ArchiveDiagClient sets={sets} />
        </div>
      </main>
      <Footer />
    </>
  );
}
