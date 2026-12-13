"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { getDb } from "@/lib/db";
import { uid } from "@/lib/ids";
import { mailConfigured, sendFollowupEmail, sendLeadAlert, sendCustomWeekAlert } from "@/lib/mail";
import { cleanSrc, cleanUtm, CUSTOM_WEEK_EDITIONS, LEAD_COOKIE, LEAD_GRADES, LEAD_ID_COOKIE, LEAD_ROLES, LEAD_TRACK_COOKIE, LEAD_TRADE_COOKIE, LEAD_GRADE_COOKIE, cleanTrack, trackForGrade } from "@/lib/leads";
import { seatsRemaining } from "@/lib/db";
import { buildScopeDelivery, buildTrialDelivery, isTestAddress, TRIAL_APPLY_KIND } from "@/lib/followup";
import { isTrialLead, SCOPE_GRADES, SCOPE_OPTIONS, scopeKind, scopeMailAllowed, TRIAL_D0_KIND } from "@/lib/trial";
import { GRADE_OPTIONS, SITE, yearlyAllowed, NO_YEARLY_MSG, needsRequired, NEEDS_MAX, NEEDS_REQUIRED_MSG, parseCheckoutPlan, isComboPlan, checkoutAmount, COMBO_GRADE_MSG } from "@/lib/config";
import { sendCheckoutAlert } from "@/lib/mail";
import { FT_KEY } from "@/lib/first-touch";

export async function submitSampleLead(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const src = cleanSrc(formData.get("src"));
  const gradeRaw = String(formData.get("grade") ?? "").trim();
  const roleRaw = String(formData.get("role") ?? "").trim();
  const grade = (LEAD_GRADES as readonly string[]).includes(gradeRaw) ? gradeRaw : "";
  const role = (LEAD_ROLES as readonly string[]).includes(roleRaw) ? roleRaw : "";
  // 原始來源：表單帶的 ft（kuanmath 轉來），否則瀏覽器第一次進站記下的 first-touch（kw_ft_src）。
  const firstSrc = cleanSrc(formData.get("ft")) || cleanSrc(decodeURIComponent((await cookies()).get(FT_KEY)?.value ?? ""));
  const utm = [
    ...(["utm_source", "utm_medium", "utm_campaign"] as const)
      .map((k) => [k, cleanUtm(formData.get(k))] as const)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}=${v}`),
    ...(firstSrc ? [`first_src=${firstSrc}`] : []),
  ].join("&");

  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const q = new URLSearchParams({ error: "請輸入有效的電子信箱。" });
    if (src) q.set("src", src);
    redirect(`/sample?${q.toString()}#get`);
  }

  const db = await getDb();
  const now = new Date().toISOString();
  const existing = await db.prepare("SELECT id FROM leads WHERE email = ?").get(email);
  // 記下「申請過試用」，試用跟進信 cron 依此判斷（只做過 /mock 的人不寄）。
  await db
    .prepare(`INSERT INTO lead_followups (email, kind, status, sent_at, error) VALUES (?, ?, 'granted', ?, '') ON CONFLICT(email, kind) DO NOTHING`)
    .run(email, TRIAL_APPLY_KIND, now);
  if (existing) {
    await db
      .prepare(
        `UPDATE leads SET hits = hits + 1, last_seen_at = ?,
           grade = CASE WHEN ? <> '' THEN ? ELSE grade END,
           role = CASE WHEN ? <> '' THEN ? ELSE role END
         WHERE email = ?`,
      )
      .run(now, grade, grade, role, role, email);
  } else {
    await db
      .prepare(
        `INSERT INTO leads (id, email, grade, role, source, utm, hits, created_at, last_seen_at)
         VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)
         ON CONFLICT(email) DO UPDATE SET hits = hits + 1, last_seen_at = excluded.last_seen_at`,
      )
      .run(uid("lead"), email, grade, role, src, utm, now, now);
    const fresh = (await db.prepare("SELECT id, created_at FROM leads WHERE email = ?").get(email)) as
      | { id: string; created_at: string }
      | undefined;
    if (fresh && mailConfigured() && isTrialLead({ created_at: fresh.created_at, grade }) && !isTestAddress(email)) {
      // 7 天試用送達信：只在第一次留信箱時寄，記在 lead_followups（trial_d0），重送表單不會再寄。
      after(async () => {
        await db
          .prepare(`INSERT INTO lead_followups (email, kind, status, sent_at, error) VALUES (?, ?, 'sending', ?, '') ON CONFLICT(email, kind) DO NOTHING`)
          .run(email, TRIAL_D0_KIND, now);
        const claim = (await db.prepare("SELECT status, sent_at FROM lead_followups WHERE email = ? AND kind = ?").get(email, TRIAL_D0_KIND)) as
          | { status: string; sent_at: string }
          | undefined;
        if (!claim || claim.status !== "sending" || claim.sent_at !== now) return;
        try {
          const mail = buildTrialDelivery({ id: fresh.id, role, grade, created_at: fresh.created_at });
          await sendFollowupEmail(email, mail.subject, mail.text);
          await db.prepare("UPDATE lead_followups SET status = 'sent' WHERE email = ? AND kind = ?").run(email, TRIAL_D0_KIND);
        } catch (err) {
          console.error("trial delivery failed", err);
          await db.prepare("UPDATE lead_followups SET status = 'failed', error = ? WHERE email = ? AND kind = ?").run(String(err).slice(0, 300), email, TRIAL_D0_KIND);
        }
      });
    }
    if (mailConfigured()) {
      after(async () => {
        try {
          await sendLeadAlert({ email, grade, role, source: src, utm, createdAt: now });
        } catch (err) {
          console.error("lead alert failed", err);
        }
      });
    }
  }

  const row = (await db.prepare("SELECT id FROM leads WHERE email = ?").get(email)) as { id: string } | undefined;
  const jar = await cookies();
  const opts = {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365,
  };
  jar.set(LEAD_COOKIE, "1", opts);
  if (row) jar.set(LEAD_ID_COOKIE, row.id, opts);
  jar.set(LEAD_TRACK_COOKIE, grade ? trackForGrade(grade) : cleanTrack(formData.get("track")) || "jh", opts);
  if (grade) jar.set(LEAD_GRADE_COOKIE, grade, opts);
  redirect(`/sample?ok=1${src ? `&src=${src}` : ""}#get`);
}

/**
 * 下載試閱後直接登記匯款訂閱：用試閱留下的信箱（kw_lead cookie）建立家長與待付款訂單，
 * 不再寄第二次登入信。不會發登入 session；之後要進後台，仍用信箱登入。
 */
export async function startSampleCheckout(formData: FormData) {
  const jar = await cookies();
  const leadId = jar.get(LEAD_ID_COOKIE)?.value ?? "";
  const db = await getDb();
  const lead = leadId
    ? ((await db.prepare("SELECT id, email, source FROM leads WHERE id = ?").get(leadId)) as
        | { id: string; email: string; source: string }
        | undefined)
    : undefined;
  if (!lead) redirect("/sample?error=" + encodeURIComponent("請先留下信箱領試閱。") + "#get");
  if (lead.email.trim().toLowerCase().endsWith("@demo.kuan.tw")) {
    redirect("/sample?error=" + encodeURIComponent("示範帳號為唯讀，無法訂閱。") + "#subscribe");
  }

  const display_name = String(formData.get("display_name") ?? "").trim().slice(0, 40);
  const gradeRaw = String(formData.get("grade") ?? "");
  const grade = (GRADE_OPTIONS as readonly string[]).includes(gradeRaw) ? gradeRaw : "";
  const plan = parseCheckoutPlan(String(formData.get("plan") ?? "monthly"));
  const exam_target = String(formData.get("exam_target") ?? "").trim().slice(0, 200);
  const needs = String(formData.get("needs") ?? "").trim().slice(0, NEEDS_MAX);
  if (!display_name || !grade) {
    redirect("/sample?error=" + encodeURIComponent("請填孩子稱呼與年級。") + "#subscribe");
  }
  if (needsRequired(grade) && !needs) {
    redirect("/sample?error=" + encodeURIComponent(NEEDS_REQUIRED_MSG) + "#subscribe");
  }
  if (plan === "yearly" && !yearlyAllowed(grade)) {
    redirect("/sample?error=" + encodeURIComponent("孩子的年級：" + NO_YEARLY_MSG) + "#subscribe");
  }
  const quoted = checkoutAmount(grade, plan);
  if (quoted == null) {
    redirect("/sample?error=" + encodeURIComponent(isComboPlan(plan) ? COMBO_GRADE_MSG : "這個方案目前無法計價，請改選單訂週練。") + "#subscribe");
  }
  const amount = quoted as number;
  if ((await seatsRemaining(db)) <= 0) redirect("/waitlist");

  const now = new Date().toISOString();
  let parent = (await db.prepare("SELECT id FROM parents WHERE email = ?").get(lead.email)) as { id: string } | undefined;
  if (!parent) {
    parent = { id: uid("parent") };
    await db.prepare("INSERT INTO parents (id, email, created_at) VALUES (?, ?, ?)").run(parent.id, lead.email, now);
  }
  const { merchantTradeNo } = await import("@/lib/ecpay");
  const childId = uid("child");
  const tradeNo = merchantTradeNo();
  await db.prepare(
    `INSERT INTO children (id, parent_id, display_name, grade, school_progress, exam_target, weak_topics, needs, is_demo, subscription_status, plan, created_at)
     VALUES (?, ?, ?, ?, '', ?, '', ?, 0, 'pending', ?, ?)`,
  ).run(childId, parent.id, display_name, grade, exam_target, needs, plan, now);
  await db.prepare(
    `INSERT INTO checkout_attempts (id, parent_id, child_id, plan, amount, status, created_at)
     VALUES (?, ?, ?, ?, ?, 'pending', ?)`,
  ).run(tradeNo, parent.id, childId, plan, amount, now);

  if (mailConfigured()) {
    after(async () => {
      try {
        await sendCheckoutAlert({ email: lead.email, displayName: display_name, grade, plan, amount, tradeNo, source: lead.source, createdAt: now, needs, via: "/sample" });
      } catch (err) {
        console.error("checkout alert failed", err);
      }
    });
  }
  jar.set(LEAD_TRADE_COOKIE, tradeNo, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect(`/sample?trade=${encodeURIComponent(tradeNo)}#subscribe`);
}

/** 試閱留資料後：選年級＋範圍。有對應週練包就寄學生版＋家長版；沒有就通知老師手動回。 */
export async function submitScopeChoice(formData: FormData) {
  const jar = await cookies();
  const leadId = jar.get(LEAD_ID_COOKIE)?.value ?? "";
  const gradeRaw = String(formData.get("scope_grade") ?? "");
  const grade = (SCOPE_GRADES as readonly string[]).includes(gradeRaw) ? gradeRaw : "";
  const opt = SCOPE_OPTIONS.find((o) => o.value === String(formData.get("scope") ?? ""));
  const note = String(formData.get("scope_note") ?? "").trim().slice(0, 200);
  const back = (q: string) => redirect(`/sample?${q}#subscribe`);
  if (!grade || !opt) back("scope=err");
  const db = await getDb();
  const lead = leadId
    ? ((await db.prepare("SELECT id, email, role FROM leads WHERE id = ?").get(leadId)) as { id: string; email: string; role: string } | undefined)
    : undefined;
  if (!lead) redirect("/sample?error=" + encodeURIComponent("請先留下信箱領試閱。") + "#get");
  const now = new Date().toISOString();
  const pack = opt!.pack && opt!.grade === grade ? opt!.pack : "";
  const allowed = scopeMailAllowed(lead.email, isTestAddress(lead.email));
  if (pack && mailConfigured() && allowed) {
    const kind = scopeKind(pack);
    await db.prepare(`INSERT INTO lead_followups (email, kind, status, sent_at, error) VALUES (?, ?, 'sending', ?, '') ON CONFLICT(email, kind) DO NOTHING`).run(lead.email, kind, now);
    const claim = (await db.prepare("SELECT status, sent_at FROM lead_followups WHERE email = ? AND kind = ?").get(lead.email, kind)) as { status: string; sent_at: string } | undefined;
    if (claim && claim.status === "sending" && claim.sent_at === now) {
      try {
        // 先標 sent 再寄，信裡的連結一打開就能用；寄失敗再改回 failed。
        await db.prepare("UPDATE lead_followups SET status = 'sent' WHERE email = ? AND kind = ?").run(lead.email, kind);
        const base = process.env.VERCEL_ENV === "production" || !process.env.VERCEL_URL ? SITE.url : `https://${process.env.VERCEL_URL}`;
        const mail = buildScopeDelivery(lead, pack, base);
        await sendFollowupEmail(lead.email, mail.subject, mail.text);
      } catch (err) {
        console.error("scope delivery failed", err);
        await db.prepare("UPDATE lead_followups SET status = 'failed', error = ? WHERE email = ? AND kind = ?").run(String(err).slice(0, 300), lead.email, kind);
        back("scope=fail");
      }
    }
    back(`scope=sent&pack=${pack}`);
  }
  // 沒有對應範圍（或預覽版的非測試信箱）：通知老師手動回。
  if (mailConfigured() && !pack && (allowed || process.env.VERCEL_ENV === "production")) {
    after(async () => {
      try {
        await sendFollowupEmail(
          SITE.contactEmail,
          `寬數週練｜待手動回覆：${grade} ${opt!.label}`,
          `信箱：${lead.email}\n年級：${grade}\n選擇：${opt!.label}\n補充：${note || "（無）"}\n時間（台北）：${new Date(now).toLocaleString("zh-TW", { timeZone: "Asia/Taipei", hour12: false })}`,
        );
      } catch (err) {
        console.error("scope manual alert failed", err);
      }
    });
  }
  back(pack && (!allowed || !mailConfigured()) && process.env.VERCEL_ENV !== "production" ? "scope=preview" : "scope=manual");
}

/** 免費客製一週題本申請：只通知老師，不記入試用，不寄 trial_d0／d1／d6。 */
export async function submitCustomWeekRequest(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const src = cleanSrc(formData.get("src"));
  const gradeRaw = String(formData.get("grade") ?? "").trim();
  const grade = (LEAD_GRADES as readonly string[]).includes(gradeRaw) ? gradeRaw : "";
  const editionRaw = String(formData.get("edition") ?? "").trim();
  const edition = (CUSTOM_WEEK_EDITIONS as readonly string[]).includes(editionRaw) ? editionRaw : "";
  const examRange = String(formData.get("exam_range") ?? "").trim().slice(0, 200);
  const childName = String(formData.get("child_name") ?? "").trim().slice(0, 40);
  const firstSrc = cleanSrc(formData.get("ft")) || cleanSrc(decodeURIComponent((await cookies()).get(FT_KEY)?.value ?? ""));
  const utm = [
    ...(["utm_source", "utm_medium", "utm_campaign"] as const)
      .map((k) => [k, cleanUtm(formData.get(k))] as const)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}=${v}`),
    ...(firstSrc ? [`first_src=${firstSrc}`] : []),
  ].join("&");

  const back = (q: string) => {
    const params = new URLSearchParams();
    if (src) params.set("src", src);
    const extra = q.includes("=") ? q : "";
    const qs = [params.toString(), extra].filter(Boolean).join("&");
    redirect(`/sample${qs ? `?${qs}` : ""}#custom-week`);
  };

  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    back("custom_error=" + encodeURIComponent("請輸入有效的電子信箱。"));
  }
  if (!grade || !edition || !examRange) {
    back("custom_error=" + encodeURIComponent("請填孩子年級、學校版本與段考範圍。"));
  }

  const db = await getDb();
  const now = new Date().toISOString();
  const id = uid("cweek");
  await db
    .prepare(
      `INSERT INTO custom_week_requests (id, email, grade, edition, exam_range, child_name, source, utm, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(id, email, grade, edition, examRange, childName, src, utm, now);

  if (mailConfigured()) {
    after(async () => {
      try {
        await sendCustomWeekAlert({
          email,
          grade,
          edition,
          examRange,
          childName,
          source: src,
          utm,
          createdAt: now,
        });
      } catch (err) {
        console.error("custom week alert failed", err);
      }
    });
  }
  const params = new URLSearchParams({ custom: "1" });
  if (src) params.set("src", src);
  redirect(`/sample?${params.toString()}#custom-week`);
}
