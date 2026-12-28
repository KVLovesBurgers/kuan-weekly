import type { MetadataRoute } from "next";
import { liveUnitPacks } from "@/lib/unit-packs";
import { LEARN_PAGES } from "@/lib/learn-pages";
import { LESSON_PREVIEWS } from "@/lib/lesson-preview";
import { SITE } from "@/lib/config";

const base = SITE.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/sample`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/quiz`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/diag`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/units`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/videos-practice`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...liveUnitPacks(now).map((u) => ({ url: `${base}/units/${u.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...LEARN_PAGES.map((p) => ({ url: `${base}/learn/${p.slug}`, lastModified: new Date(p.updated), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/preview`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    { url: `${base}/exam-pack`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...LESSON_PREVIEWS.map((l) => ({ url: `${base}/preview/${l.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
