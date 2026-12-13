"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getParent, logoutParent, requestMagicLink } from "@/lib/auth";
import { getDb, seatsRemaining, type ChildRow } from "@/lib/db";
import { DEMO_PARENT_EMAIL } from "@/lib/config";

const DEMO_READONLY = "/dashboard?error=" + encodeURIComponent("示範帳號為唯讀，無法新增或修改資料。");
import { uid } from "@/lib/ids";
import { SITE, yearlyAllowed, NO_YEARLY_MSG, priceTier, UNKNOWN_GRADE_MSG, needsRequired, NEEDS_MAX, NEEDS_REQUIRED_MSG, parseCheckoutPlan, isComboPlan, checkoutAmount, COMBO_GRADE_MSG } from "@/lib/config";
import { mailConfigured, sendCheckoutAlert } from "@/lib/mail";
import { after } from "next/server";
import { safeNextPath } from "@/lib/safe-next";

export async function sendLoginLink(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const next = safeNextPath(String(formData.get("next") ?? "/dashboard"));
  const res = await requestMagicLink(email, next);
  if (!res.ok) {
    const q = new URLSearchParams({ error: res.error, next });
    redirect(`/login?${q.toString()}`);
  }
  const q = new URLSearchParams({ sent: "1", email: res.email, next });
  if (res.showLink) q.set("link", res.url);
  redirect(`/login?${q.toString()}`);
}

export async function doLogout() {
  await logoutParent();
  redirect("/");
}

export async function joinWaitlist(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const child_grade = String(formData.get("grade") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    redirect("/waitlist?error=" + encodeURIComponent("請輸入有效信箱。"));
  }
  const db = await getDb();
  await db.prepare(
    "INSERT INTO waitlist (id, email, child_grade, note, created_at) VALUES (?, ?, ?, ?, ?)",
  ).run(uid("wait"), email, child_grade, note, new Date().toISOString());
  redirect("/waitlist?ok=1");
}

export async function saveChildProfile(formData: FormData) {
  const parent = await getParent();
  if (!parent) redirect("/login");
  if (parent.email === DEMO_PARENT_EMAIL) redirect(DEMO_READONLY);
  const id = String(formData.get("child_id") ?? "");
  const db = await getDb();
  const child = (await db.prepare("SELECT * FROM children WHERE id = ? AND parent_id = ?").get(id, parent.id)) as
    | ChildRow
    | undefined;
  if (!child) redirect("/dashboard");
  await db.prepare(
    `UPDATE children SET display_name=?, grade=?, school_progress=?, exam_target=?, weak_topics=? WHERE id=?`,
  ).run(
    String(formData.get("display_name") ?? child.display_name).trim() || child.display_name,
    String(formData.get("grade") ?? ""),
    String(formData.get("school_progress") ?? ""),
    String(formData.get("exam_target") ?? ""),
    String(formData.get("weak_topics") ?? ""),
    id,
  );
  revalidatePath("/dashboard");
  redirect("/dashboard?saved=1");
}

export async function saveFeedback(formData: FormData) {
  const parent = await getParent();
  if (!parent) redirect("/login");
  if (parent.email === DEMO_PARENT_EMAIL) redirect(DEMO_READONLY);
  const childId = String(formData.get("child_id") ?? "");
  const weekId = String(formData.get("week_id") ?? "");
  const db = await getDb();
  const child = await db.prepare("SELECT id FROM children WHERE id = ? AND parent_id = ?").get(childId, parent.id);
  if (!child) redirect("/dashboard");
  const difficulty = String(formData.get("difficulty") ?? "");
  const completion = String(formData.get("completion") ?? "");
  const stuck = String(formData.get("stuck_topic") ?? "").trim();
  if (!["too_easy", "ok", "too_hard"].includes(difficulty)) {
    redirect("/dashboard?error=" + encodeURIComponent("請選擇難度。"));
  }
  if (!["none", "some", "all"].includes(completion)) {
    redirect("/dashboard?error=" + encodeURIComponent("請選擇完成度。"));
  }
  await db.prepare(
    `INSERT INTO feedback (id, child_id, week_id, difficulty, completion, stuck_topic, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(child_id, week_id) DO UPDATE SET
       difficulty=excluded.difficulty,
       completion=excluded.completion,
       stuck_topic=excluded.stuck_topic,
       created_at=excluded.created_at`,
  ).run(uid("fb"), childId, weekId, difficulty, completion, stuck, new Date().toISOString());
  revalidatePath("/dashboard");
  redirect("/dashboard?fb=1");
}

export async function startCheckout(formData: FormData) {
  const plan = parseCheckoutPlan(String(formData.get("plan") ?? "monthly"));
  const parent = await getParent();
  if (!parent) {
    const next = isComboPlan(plan) ? "/subscribe?offer=combo" : "/subscribe";
    redirect("/login?next=" + encodeURIComponent(next));
  }
  if (parent.email === DEMO_PARENT_EMAIL) redirect(DEMO_READONLY);
  const display_name = String(formData.get("display_name") ?? "").trim();
  const grade = String(formData.get("grade") ?? "");
  const school_progress = String(formData.get("school_progress") ?? "");
  const exam_target = String(formData.get("exam_target") ?? "");
  const weak_topics = String(formData.get("weak_topics") ?? "");
  const needs = String(formData.get("needs") ?? "").trim().slice(0, NEEDS_MAX);
  const back = (message: string): never => {
    const offer = isComboPlan(plan) ? "&offer=combo" : "";
    redirect("/subscribe?error=" + encodeURIComponent(message) + offer);
  };
  if (!display_name) back("請填孩子稱呼。");
  if (!priceTier(grade)) back(UNKNOWN_GRADE_MSG);
  if (needsRequired(grade) && !needs) back(NEEDS_REQUIRED_MSG);
  if (plan === "yearly" && !yearlyAllowed(grade)) back(NO_YEARLY_MSG);
  const quoted = checkoutAmount(grade, plan);
  if (quoted == null) back(isComboPlan(plan) ? COMBO_GRADE_MSG : "這個方案目前無法計價，請改選單訂週練。");
  const amount = quoted as number;

  const db = await getDb();
  if ((await seatsRemaining(db)) <= 0) redirect("/waitlist");

  const { merchantTradeNo } = await import("@/lib/ecpay");
  const childId = uid("child");
  const tradeNo = merchantTradeNo();
  const now = new Date().toISOString();
  await db.prepare(
    `INSERT INTO children (id, parent_id, display_name, grade, school_progress, exam_target, weak_topics, needs, is_demo, subscription_status, plan, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, 'pending', ?, ?)`,
  ).run(childId, parent.id, display_name, grade, school_progress, exam_target, weak_topics, needs, plan, now);

  await db.prepare(
    `INSERT INTO checkout_attempts (id, parent_id, child_id, plan, amount, status, created_at)
     VALUES (?, ?, ?, ?, ?, 'pending', ?)`,
  ).run(tradeNo, parent.id, childId, plan, amount, now);

  if (mailConfigured()) {
    const email = parent.email;
    after(async () => {
      try {
        await sendCheckoutAlert({ email, displayName: display_name, grade, plan, amount, tradeNo, source: "subscribe", createdAt: now, needs, via: "/subscribe" });
      } catch (err) {
        console.error("checkout alert failed", err);
      }
    });
  }

  redirect(`/subscribe/pay?trade=${encodeURIComponent(tradeNo)}`);
}

// 國三會考系列課候補（2026-11-09 使用者拍板：只收候補、不報價、不收款）。
export async function joinHuikaoWaitlist(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const child_grade = String(formData.get("grade") ?? "國三").trim();
  const note = String(formData.get("note") ?? "").trim().slice(0, 500);
  const src = String(formData.get("src") ?? "").trim().toLowerCase();
  const cleanSource = /^[a-z0-9_-]{1,40}$/.test(src) ? src : "direct";
  const fail = (message: string): never => {
    redirect("/huikao?error=" + encodeURIComponent(message) + (cleanSource !== "direct" ? "&src=" + cleanSource : ""));
  };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail("請輸入有效信箱。");
  try {
    const db = await getDb();
    await db.prepare(
      "INSERT INTO waitlist (id, email, child_grade, note, created_at) VALUES (?, ?, ?, ?, ?)",
    ).run(uid("wait"), email, child_grade, `【會考課】src=${cleanSource}｜${note}`, new Date().toISOString());
  } catch (err) {
    console.error("huikao waitlist failed", err);
    return fail("名單暫時寫不進去。請改私訊吳寬老師「會考課」。");
  }
  redirect("/huikao?ok=1");
}
