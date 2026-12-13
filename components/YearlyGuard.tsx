"use client";
import { useEffect } from "react";

const JUNIOR = new Set(["國一", "國二", "國三"]);

/** 年繳依年級月費×10。週練＋週課合購只留國一～國三；換到其他年級時改回單訂週練月繳。 */
export function YearlyGuard({ gradeId, planId }: { gradeId: string; planId: string }) {
  useEffect(() => {
    const grade = document.getElementById(gradeId) as HTMLSelectElement | null;
    const plan = document.getElementById(planId) as HTMLSelectElement | null;
    if (!grade || !plan) return;
    const sync = () => {
      const yearly = plan.querySelector<HTMLOptionElement>('option[value="yearly"]');
      if (yearly) {
        yearly.disabled = !grade.value;
        if (!grade.value && plan.value === "yearly") plan.value = "monthly";
      }
      const junior = JUNIOR.has(grade.value);
      for (const value of ["combo_monthly", "combo_yearly"]) {
        const opt = plan.querySelector<HTMLOptionElement>(`option[value="${value}"]`);
        if (!opt) continue;
        opt.disabled = !junior;
      }
      if (!junior && (plan.value === "combo_monthly" || plan.value === "combo_yearly")) {
        plan.value = "monthly";
      }
    };
    sync();
    grade.addEventListener("change", sync);
    return () => grade.removeEventListener("change", sync);
  }, [gradeId, planId]);
  return null;
}
