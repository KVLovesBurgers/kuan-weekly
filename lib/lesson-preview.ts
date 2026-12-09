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
];

export function lessonBySlug(slug: string) {
  return LESSON_PREVIEWS.find((l) => l.slug === slug) ?? null;
}

/** IG 私訊吳寬老師，預填「週課」。 */
export const PREVIEW_IG_URL = `https://ig.me/m/saber_math?text=${encodeURIComponent("週課")}`;
