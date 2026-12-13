/**
 * 試看影片檔名（含隨機碼）。只給 middleware 與觀看頁的伺服器元件用。
 * 不要從客戶端元件 import，表單頁的 HTML 與 JS 才不會帶出影片網址。
 * 新的一堂：這裡加一列，檔案放 public/preview-media/，目錄列在 lib/lesson-preview.ts。
 */
export const PREVIEW_MEDIA: Record<string, string> = {
  "g7-3-1": "g7-3-1-p1-48cf375b.mp4",
  "g7-3-2": "g7-3-2-p1-08012bcc.mp4",
  "g8-4-3": "g8-4-3-p1-8a225c54.mp4",
  "g9-3-1": "g9-3-1-p1-8f40dc21.mp4",
};

export function previewFileFor(slug: string) {
  return PREVIEW_MEDIA[slug] ?? null;
}

/** 路徑必須完全等於已知檔名，才當作這堂的影片。 */
export function lessonSlugForMediaPath(pathname: string) {
  if (!pathname.startsWith("/preview-media/") || pathname.includes("..")) return null;
  const base = pathname.slice("/preview-media/".length);
  for (const [slug, file] of Object.entries(PREVIEW_MEDIA)) {
    if (base === file) return slug;
  }
  return null;
}
