"use client";

import { useSearchParams } from "next/navigation";
import { joinHuikaoWaitlist } from "@/app/actions/parent";

export function HuikaoMailForm() {
  const sp = useSearchParams();
  const src = sp.get("src") ?? "";
  const ok = sp.get("ok");
  const error = sp.get("error") ?? "";
  return (
    <>
      {ok ? <p className="banner ok">已留下信箱。老師會用這個信箱聯絡你。</p> : null}
      {error ? <p className="banner warn">{error.slice(0, 80)}</p> : null}
      <form action={joinHuikaoWaitlist} className="form card" style={{ maxWidth: 520, marginTop: 8 }}>
        <input type="hidden" name="src" value={src} />
        <label htmlFor="hk_email">電子信箱</label>
        <input id="hk_email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        <label htmlFor="hk_grade">孩子年級</label>
        <select id="hk_grade" name="grade" defaultValue="國三">
          <option>國三</option>
          <option>國二</option>
          <option>國一</option>
          <option>其他</option>
        </select>
        <label htmlFor="hk_note">最想加強的單元（選填）</label>
        <textarea id="hk_note" name="note" placeholder="例如：二次函數、圓、應用題" />
        <button className="btn btn-paper" type="submit">
          留下信箱
        </button>
      </form>
    </>
  );
}
