/** 第三次段考加強卷試閱。網址與 lib/config.ts 的 SOCIAL 一致；私訊深連結比照 /huikao 的關鍵字 DM。 */
export const IG_HANDLE = "@saber_math";
export const IG_PROFILE = "https://www.instagram.com/saber_math/";
export const IG_PAY = "https://ig.me/m/saber_math?text=" + encodeURIComponent("匯款");
export const FB_URL = "https://www.facebook.com/profile.php?id=61594502669915";
export const FB_NAME = "吳寬數學";
export const SHOPEE_URL = "https://shopee.tw/ohmygodkevin365";

export const SHEET_SIZES = "(max-width: 860px) calc(100vw - 72px), 520px";
export const SHEET_WIDTHS = [480, 640, 960, 1200] as const;

export type SheetKind = "student" | "solution";
export type GradeId = "g7" | "g8" | "g9" | "h1" | "h2" | "h3";

export const EXAM_GRADES: { id: GradeId; label: string; topic: string | null }[] = [
  { id: "g7", label: "國一", topic: "含括號代數式化簡、一元一次方程式等第三次段考核心偏難題" },
  { id: "g8", label: "國二", topic: "一元二次方程式（因式分解、配方法、公式解等）" },
  { id: "g9", label: "國三", topic: "三角形的外心、內心、重心與推理證明" },
  { id: "h1", label: "高一", topic: "多項式函數、餘式定理與不等式" },
  { id: "h2", label: "高二", topic: "平面向量（數A）等第三次段考核心偏難題" },
  { id: "h3", label: "高三", topic: null },
];

export function parseGrade(raw: string): GradeId {
  return EXAM_GRADES.some((g) => g.id === raw) ? (raw as GradeId) : "g7";
}

export function hasSheet(id: GradeId) {
  return id !== "h3";
}

export function sheetSrcSet(grade: GradeId, kind: SheetKind, ext: "avif" | "webp") {
  return SHEET_WIDTHS.map((w) => `/exam-pack-media/${grade}-${kind}-${w}.${ext} ${w}w`).join(", ");
}

export function cleanPackSrc(raw: string) {
  const s = raw.trim().toLowerCase();
  return /^[a-z0-9_-]{1,40}$/.test(s) ? s : "";
}

export function gradeHref(id: GradeId, src: string) {
  const q = new URLSearchParams();
  if (src) q.set("src", src);
  q.set("grade", id);
  return `/exam-pack?${q.toString()}#preview-tabs`;
}
