"use client";

import { useSearchParams } from "next/navigation";
import { PREVIEW_IG_URL } from "@/lib/lesson-preview";
import { SITE } from "@/lib/config";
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
        想了解週練＋週課合購？私訊吳寬老師「週課」
      </h2>
      <p className="muted" style={{ marginTop: 0 }}>
        這段看完，私訊吳寬老師「週課」，了解週練和週課一起上的方式。
      </p>
      <div className="cta-row">
        <a className="btn btn-ink" href={PREVIEW_IG_URL} target="_blank" rel="noopener noreferrer" onClick={() => onClick(lesson)}>
          私訊吳寬老師「週課」
        </a>
        <a className="btn btn-paper" href={mail} onClick={() => onClick(`${lesson}-mail`)}>
          寄信給吳寬老師
        </a>
      </div>
    </div>
  );
}
