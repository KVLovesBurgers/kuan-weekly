import raw from "./diag-questions.json";
import type { DiagDetail, DiagQuestion, DiagScore, DiagSet } from "@/lib/diag";

/** 凍結自 2026 第二次段考上線時的 /diag 題組與範圍說明。 */
export const EXAM2_DIAG_SETS: { id: DiagSet; level: "國中" | "高中"; label: string; scope: string; grade: string }[] = [
  { id: "g7", level: "國中", label: "國一", scope: "因數倍數、質因數分解、最大公因數與最小公倍數、分數四則運算", grade: "國一" },
  { id: "g8", level: "國中", label: "國二", scope: "平方根與估值、根式運算、畢氏定理、坐標距離", grade: "國二" },
  { id: "g9", level: "國中", label: "國三", scope: "圓心角與圓周角、弦心距、切線、圓內接四邊形、扇形", grade: "國三" },
  { id: "g10", level: "高中", label: "高一", scope: "指數與常用對數、直線方程式、點到直線距離、圓方程式、圓與直線（108 課綱第一冊）", grade: "高一" },
  { id: "g11", level: "高中", label: "高二", scope: "弧度量、三角函數圖形、和差角公式、疊合（108 課綱第三冊A）", grade: "高二" },
  { id: "g12", level: "高中", label: "高三（學測複習）", scope: "指數與對數、排列組合、機率", grade: "高三" },
];

const ALL = raw as DiagQuestion[];
export const exam2DiagQuestions = (set: DiagSet) => ALL.filter((q) => q.set === set);

export function exam2CleanAnswers(set: DiagSet, input: Record<string, unknown>) {
  const ids = new Set(exam2DiagQuestions(set).map((q) => q.id));
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(input ?? {})) {
    const n = Number(v);
    if (ids.has(k) && Number.isInteger(n) && n >= 1 && n <= 5) out[k] = n;
  }
  return out;
}

export function exam2GradeDiag(set: DiagSet, answers: Record<string, number>): DiagScore {
  const qs = exam2DiagQuestions(set);
  const marks = qs.map((q) => ({ id: q.id, unit: q.unit, correct: answers[q.id] === q.answer }));
  const map = new Map<string, { unit: string; correct: number; total: number }>();
  for (const m of marks) {
    const u = map.get(m.unit) ?? { unit: m.unit, correct: 0, total: 0 };
    u.total += 1;
    if (m.correct) u.correct += 1;
    map.set(m.unit, u);
  }
  const units = [...map.values()];
  const weak = units.filter((u) => u.correct < u.total).sort((a, b) => a.correct / a.total - b.correct / b.total).map((u) => u.unit);
  return { set, score: marks.filter((m) => m.correct).length, total: qs.length, units, weak, marks: marks.map(({ id, correct }) => ({ id, correct })) };
}

export function exam2DiagDetails(set: DiagSet, answers: Record<string, number>): DiagDetail[] {
  return exam2DiagQuestions(set).map((q) => ({
    id: q.id,
    chosen: answers[q.id] ?? 0,
    answer: q.answer,
    correct: answers[q.id] === q.answer,
    explanation: q.explanation,
  }));
}
