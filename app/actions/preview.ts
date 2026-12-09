"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { getDb } from "@/lib/db";
import { uid } from "@/lib/ids";
import { FT_KEY } from "@/lib/first-touch";
import { lessonBySlug } from "@/lib/lesson-preview";
import { LEAD_GRADES, LEAD_ROLES, cleanSrc, cleanUtm } from "@/lib/leads";
import { mailConfigured, sendPreviewAlert } from "@/lib/mail";
import { PREVIEW_COOKIE, PREVIEW_COOKIE_MAX_AGE, signPreviewCookie } from "@/lib/preview-cookie";
import { upsertPreviewLead } from "@/lib/preview-leads";

export async function submitPreviewLead(formData: FormData) {
  const lesson = String(formData.get("lesson") ?? "").trim();
  const item = lessonBySlug(lesson);
  if (!item) redirect("/preview");

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const src = cleanSrc(formData.get("src"));
  const gradeRaw = String(formData.get("grade") ?? "").trim();
  const roleRaw = String(formData.get("role") ?? "").trim();
  const grade = (LEAD_GRADES as readonly string[]).includes(gradeRaw) ? gradeRaw : "";
  const role = (LEAD_ROLES as readonly string[]).includes(roleRaw) ? roleRaw : "";
  const jar = await cookies();
  const firstSrc = cleanSrc(formData.get("ft")) || cleanSrc(decodeURIComponent(jar.get(FT_KEY)?.value ?? ""));
  const utm = (["utm_source", "utm_medium", "utm_campaign"] as const)
    .map((k) => [k, cleanUtm(formData.get(k))] as const)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`)
    .join("&");

  const back = (message: string): never => {
    const q = new URLSearchParams({ error: message });
    if (src) q.set("src", src);
    redirect(`/preview/${lesson}?${q.toString()}#get`);
  };

  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    back("請輸入有效的電子信箱。");
  }
  if (!role) back("請選擇家長或學生。");

  let saved: Awaited<ReturnType<typeof upsertPreviewLead>>;
  let db: Awaited<ReturnType<typeof getDb>>;
  try {
    saved = await upsertPreviewLead({
      email,
      grade,
      role,
      lesson,
      source: src,
      firstSrc,
      utm,
    });
    db = await getDb();
    const now = new Date().toISOString();
    await db
      .prepare("INSERT INTO site_events (id, kind, target, source, created_at) VALUES (?, 'preview_unlock', ?, ?, ?)")
      .run(uid("ev"), lesson, src, now);
    jar.set(PREVIEW_COOKIE, await signPreviewCookie(email), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: PREVIEW_COOKIE_MAX_AGE,
    });
  } catch (err) {
    console.error("preview lead failed", err);
    return back("名單暫時寫不進去。請改私訊吳寬老師「週課」。");
  }

  const previewTest = email.startsWith("jjredick365+previewtest");
  if ((saved.created && mailConfigured()) || previewTest) {
    after(async () => {
      if (saved.created && mailConfigured()) {
        try {
          await sendPreviewAlert({
            email,
            grade,
            role,
            lesson: item.title,
            source: src,
            firstSrc,
            utm,
            createdAt: saved.createdAt,
          });
        } catch (err) {
          console.error("preview alert failed", err);
        }
      }
      if (previewTest) {
        try {
          await db.prepare("DELETE FROM lesson_preview_leads WHERE email = ?").run(email);
          await db.prepare("DELETE FROM site_events WHERE kind LIKE 'preview_%' AND source = ?").run(src || "previewtest");
        } catch (err) {
          console.error("preview test cleanup failed", err);
        }
      }
    });
  }

  redirect(`/preview/${lesson}/watch`);
}
