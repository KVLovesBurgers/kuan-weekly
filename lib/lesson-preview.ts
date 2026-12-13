/** 週課試看目錄。新的一堂加一列，並在 lib/lesson-preview-files.ts 加上對應影片檔名。 */

export type LessonPreview = {
  slug: string;
  gradeLabel: string;
  code: string;
  unit: string;
  title: string;
  poster: string;
  minutes: number;
};

export const LESSON_PREVIEWS: readonly LessonPreview[] = [
  {
    slug: "g7-3-1",
    gradeLabel: "國一",
    code: "3-1",
    unit: "以符號列式與運算",
    title: "國一 3-1 以符號列式與運算",
    poster: "/preview-media/g7-3-1-p1.webp",
    minutes: 10,
  },
  {
    slug: "g7-3-2",
    gradeLabel: "國一",
    code: "3-2",
    unit: "一元一次方程式",
    title: "國一 3-2 一元一次方程式",
    poster: "/preview-media/g7-3-2-p1.webp",
    minutes: 11,
  },
  {
    slug: "g8-4-3",
    gradeLabel: "國二",
    code: "4-3",
    unit: "一元二次方程式的應用",
    title: "國二 4-3 一元二次方程式的應用",
    poster: "/preview-media/g8-4-3-p1.webp",
    minutes: 8,
  },
  {
    slug: "g9-3-1",
    gradeLabel: "國三",
    code: "3-1",
    unit: "推理證明",
    title: "國三 3-1 推理證明",
    poster: "/preview-media/g9-3-1-p1.webp",
    minutes: 9,
  },
];

export function lessonBySlug(slug: string) {
  return LESSON_PREVIEWS.find((l) => l.slug === slug) ?? null;
}

/** IG 私訊吳寬老師，預填「週課」。 */
export const PREVIEW_IG_URL = `https://ig.me/m/saber_math?text=${encodeURIComponent("週課")}`;

/**
 * 各年級週課第一段試看。國一 3-2、國二 4-3、國三 3-1 各連自己年級的第一段。
 * 某年級的第一段還沒有時，才暫時連到國一（見 previewIsFallback）。
 */
export const GRADE_PREVIEW = {
  g7: "g7-3-2",
  g8: "g8-4-3",
  g9: "g9-3-1",
} as const;

export type GradePreviewKey = keyof typeof GRADE_PREVIEW;

export const GRADE_PREVIEW_LABEL: Record<GradePreviewKey, string> = {
  g7: "國一",
  g8: "國二",
  g9: "國三",
};

export function gradePreviewKey(grade: string): GradePreviewKey | null {
  if (grade === "國一") return "g7";
  if (grade === "國二") return "g8";
  if (grade === "國三") return "g9";
  return null;
}

/** 沒有對應年級（或年級不明）時用國一那支。 */
export function previewSlugForGrade(grade: string) {
  const key = gradePreviewKey(grade);
  return key ? GRADE_PREVIEW[key] : GRADE_PREVIEW.g7;
}

/** 該年級的對照還沒有自己的第一段，暫時連到別的年級。 */
export function previewIsFallback(grade: string) {
  const key = gradePreviewKey(grade);
  if (!key) return false;
  return !GRADE_PREVIEW[key].startsWith(`${key}-`);
}

export function previewFallbackGrades() {
  return (Object.keys(GRADE_PREVIEW) as GradePreviewKey[])
    .filter((key) => !GRADE_PREVIEW[key].startsWith(`${key}-`))
    .map((key) => GRADE_PREVIEW_LABEL[key]);
}

export function previewHref(grade: string, src: string) {
  const slug = previewSlugForGrade(grade);
  const q = src ? `?src=${encodeURIComponent(src)}` : "";
  return `/preview/${slug}${q}`;
}

export function previewAbsolute(grade: string, src: string, base: string) {
  return `${base}${previewHref(grade, src)}`;
}

export function previewLinkLabel(grade: string) {
  return previewIsFallback(grade) ? "先看國一示範單元" : "看週課第一段";
}

/** /sample 的年級按鈕。src 固定 sample。還沒有自己的第一段時，誠實標成國一示範。 */
export function previewButton(key: GradePreviewKey) {
  const grade = GRADE_PREVIEW_LABEL[key];
  const slug = GRADE_PREVIEW[key];
  const lesson = lessonBySlug(slug);
  const fallback = !slug.startsWith(`${key}-`);
  const own = lesson ? `看${grade} ${lesson.code} 週課第一段` : `看${grade}第一段`;
  return {
    grade,
    fallback,
    label: fallback ? `${grade}：先看國一示範單元` : own,
    href: previewHref(grade, "sample"),
  };
}
