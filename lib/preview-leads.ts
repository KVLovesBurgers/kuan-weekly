import { getDb } from "./db";
import { uid } from "./ids";
import { lessonBySlug } from "./lesson-preview";

export type PreviewLeadInput = {
  email: string;
  grade: string;
  role: string;
  lesson: string;
  source: string;
  firstSrc: string;
  utm: string;
};

/**
 * 只寫 lesson_preview_leads。不寫 leads、不寫 lead_followups，
 * 試用跟進信 cron 就不會把試看的人當成試閱名單。
 */
export async function upsertPreviewLead(input: PreviewLeadInput, now = new Date().toISOString()) {
  if (!lessonBySlug(input.lesson)) throw new Error("unknown lesson");
  const db = await getDb();
  const existing = (await db
    .prepare("SELECT id, created_at FROM lesson_preview_leads WHERE email = ? AND lesson = ?")
    .get(input.email, input.lesson)) as { id: string; created_at: string } | undefined;
  if (existing) {
    await db
      .prepare(
        `UPDATE lesson_preview_leads SET
           last_seen_at = ?,
           grade = CASE WHEN ? <> '' THEN ? ELSE grade END,
           role = CASE WHEN ? <> '' THEN ? ELSE role END,
           source = CASE WHEN ? <> '' THEN ? ELSE source END,
           first_src = CASE WHEN first_src = '' THEN ? ELSE first_src END,
           utm = CASE WHEN ? <> '' THEN ? ELSE utm END
         WHERE email = ? AND lesson = ?`,
      )
      .run(
        now,
        input.grade,
        input.grade,
        input.role,
        input.role,
        input.source,
        input.source,
        input.firstSrc,
        input.utm,
        input.utm,
        input.email,
        input.lesson,
      );
    return { created: false as const, id: existing.id, createdAt: existing.created_at };
  }
  const id = uid("pview");
  await db
    .prepare(
      `INSERT INTO lesson_preview_leads
         (id, email, grade, role, lesson, source, first_src, utm, created_at, last_seen_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(id, input.email, input.grade, input.role, input.lesson, input.source, input.firstSrc, input.utm, now, now);
  return { created: true as const, id, createdAt: now };
}
