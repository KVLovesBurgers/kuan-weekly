"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PREVIEW_IG_URL } from "@/lib/lesson-preview";
import { COMBO, SITE, money, yearlyFromMonthly } from "@/lib/config";
import { currentOrFirstTouch } from "@/lib/first-touch";
import { track } from "@/lib/track-client";
import styles from "@/app/preview/preview.module.css";

export function PreviewPlayer({ src, poster, title }: { src: string; poster: string; title: string }) {
  return (
    <video
      className={styles.player}
      controls
      playsInline
      preload="none"
      poster={poster}
      aria-label={title}
      onEnded={() => {
        const el = document.getElementById("preview-next");
        if (!el) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

export function PreviewCta({ lesson }: { lesson: string }) {
  const srcHint = useSearchParams().get("src") ?? "";
  const mail = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent("週課")}`;
  const onClick = (target: string) => track("preview_cta_click", target, currentOrFirstTouch() || srcHint);
  return (
    <div id="preview-next" className="card" style={{ marginTop: 20, scrollMarginTop: 80 }}>
      <h2 className="display" style={{ fontSize: 22, margin: "0 0 8px" }}>
        看完這段，選合購或只訂週練
      </h2>
      <p className="muted" style={{ marginTop: 0 }}>
        國一～國三合購週練＋週課，月費 {SITE.currency}{money(COMBO.monthly)}，年繳 {SITE.currency}{money(yearlyFromMonthly(COMBO.monthly))}（＝月費×10，省 2 個月）。也可以只訂週練。想先問，私訊吳寬老師「週課」。
      </p>
      <div className="cta-row">
        <Link href="/#pricing" className="btn btn-ink" onClick={() => onClick(`${lesson}-pricing`)}>
          看合購與單訂週練
        </Link>
        <a className="btn btn-paper" href={PREVIEW_IG_URL} target="_blank" rel="noopener noreferrer" onClick={() => onClick(lesson)}>
          私訊吳寬老師「週課」
        </a>
        <a className="btn btn-paper" href={mail} onClick={() => onClick(`${lesson}-mail`)}>
          寄信給吳寬老師
        </a>
      </div>
    </div>
  );
}
