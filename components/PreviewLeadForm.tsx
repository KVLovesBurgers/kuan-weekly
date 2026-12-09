"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { submitPreviewLead } from "@/app/actions/preview";
import { readFirstTouch } from "@/lib/first-touch";
import { LEAD_GRADES, LEAD_ROLES, cleanSrc, cleanUtm } from "@/lib/leads";

export function PreviewLeadForm({ lesson }: { lesson: string }) {
  const sp = useSearchParams();
  const srcFromUrl = cleanSrc(sp.get("src"));
  const error = (sp.get("error") ?? "").slice(0, 80);
  const needEmail = sp.get("need") === "email";
  const [src, setSrc] = useState(srcFromUrl);
  const [ft, setFt] = useState("");
  const utm = {
    utm_source: cleanUtm(sp.get("utm_source")),
    utm_medium: cleanUtm(sp.get("utm_medium")),
    utm_campaign: cleanUtm(sp.get("utm_campaign")),
  };

  useEffect(() => {
    const remembered = readFirstTouch();
    setSrc(srcFromUrl || remembered);
    setFt(cleanSrc(sp.get("ft")) || remembered);
  }, [srcFromUrl, sp]);

  return (
    <form id="get" action={submitPreviewLead} className="form card lead-form" style={{ marginTop: 20, scrollMarginTop: 80 }}>
      <h2 className="display" style={{ fontSize: 26, margin: 0 }}>
        留下信箱，現在看第一段
      </h2>
      <p className="muted" style={{ margin: 0 }}>
        填完就進影片。
      </p>
      {needEmail ? (
        <p className="banner warn" role="status" style={{ margin: 0 }}>
          請先留下電子信箱，再看這一段。
        </p>
      ) : null}
      {error ? (
        <p className="banner warn" role="alert" style={{ margin: 0 }}>
          {error}
        </p>
      ) : null}
      <input type="hidden" name="lesson" value={lesson} />
      <input type="hidden" name="src" value={src} />
      {ft ? <input type="hidden" name="ft" value={ft} /> : null}
      {Object.entries(utm).map(([k, v]) => (v ? <input key={k} type="hidden" name={k} value={v} /> : null))}
      <label htmlFor="preview_email">電子信箱（必填）</label>
      <input
        id="preview_email"
        name="email"
        type="email"
        required
        maxLength={200}
        autoComplete="email"
        inputMode="email"
        placeholder="you@example.com"
      />
      <fieldset className="lead-role">
        <legend>我是</legend>
        {LEAD_ROLES.map((r, i) => (
          <label key={r} className="lead-radio">
            <input type="radio" name="role" value={r} defaultChecked={i === 0} /> {r}
          </label>
        ))}
      </fieldset>
      <label htmlFor="preview_grade">孩子年級</label>
      <select id="preview_grade" name="grade" defaultValue="國一">
        {LEAD_GRADES.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <button className="btn btn-ink" type="submit">
        看第一段
      </button>
      <p className="muted" style={{ margin: 0, fontSize: 13 }}>
        信箱用來通知吳寬老師有人看這一段，不會因此寄試閱跟進信，也不會提供給第三方。想刪除隨時來信告知。詳見
        <Link href="/privacy" className="u">
          隱私權政策
        </Link>
        。
      </p>
    </form>
  );
}
