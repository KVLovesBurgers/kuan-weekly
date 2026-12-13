/**
 * 印出 trial_d0／trial_d1／trial_d6 的信件文字。只輸出到終端，不寄信。
 * 用法：npx tsx scripts/print-trial-mails.ts
 */
import { buildFollowup, buildTrialDelivery, buildTrialReminder } from "../lib/followup";

const grades = ["國一", "國二", "高一"] as const;
const roles = ["家長", "學生"] as const;
const created_at = "2026-12-01T02:00:00.000Z";

for (const grade of grades) {
  for (const role of roles) {
    const lead = { id: "print-only", role, grade, created_at };
    const blocks = [
      ["trial_d1", buildFollowup(lead)],
      ["trial_d0", buildTrialDelivery(lead)],
      ["trial_d6", buildTrialReminder(lead)],
    ] as const;
    for (const [kind, mail] of blocks) {
      console.log(`\n========== ${kind} ${role} ${grade} ==========`);
      console.log(`主旨：${mail.subject}`);
      console.log(mail.text);
    }
  }
}
