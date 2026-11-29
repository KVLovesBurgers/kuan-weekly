"use server";

import { tex } from "@/components/UnitLesson";
import type { DiagSet } from "@/lib/diag";
import { exam2CleanAnswers, exam2DiagDetails, exam2DiagQuestions, exam2GradeDiag } from "@/lib/archive/exam2-2026/diag";

const SETS: DiagSet[] = ["g7", "g8", "g9", "g10", "g11", "g12"];

export async function scoreArchiveExam2Diag(input: { set: string; answers: Record<string, unknown> }) {
  const set = SETS.includes(input.set as DiagSet) ? (input.set as DiagSet) : null;
  if (!set || exam2DiagQuestions(set).length === 0) return { ok: false as const, error: "題組不存在。" };
  const answers = exam2CleanAnswers(set, input.answers);
  const score = exam2GradeDiag(set, answers);
  const details = exam2DiagDetails(set, answers).map((d) => {
    const q = exam2DiagQuestions(set).find((x) => x.id === d.id)!;
    return { ...d, explanation: tex(d.explanation), stem: tex(q.stem), options: q.options.map(tex) };
  });
  return { ok: true as const, score, details };
}
