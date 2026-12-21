"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import {
  EXAM_GRADES,
  FB_NAME,
  FB_URL,
  IG_HANDLE,
  IG_PAY,
  SHEET_SIZES,
  SHOPEE_URL,
  type GradeId,
  type SheetKind,
  cleanPackSrc,
  gradeHref,
  hasSheet,
  parseGrade,
  sheetSrcSet,
} from "./grades";
import styles from "./exam-pack.module.css";

const KIND_LABEL: Record<SheetKind, string> = {
  student: "學生卷",
  solution: "家長詳解",
};

function sheetAlt(label: string, kind: SheetKind) {
  return kind === "student"
    ? `${label}第三次段考加強卷學生卷試閱，題目頁`
    : `${label}第三次段考加強卷三欄式家長詳解試閱，含破題直覺、完整推導與常見陷阱`;
}

function SheetPicture({
  grade,
  kind,
  label,
  eager,
  priority,
}: {
  grade: GradeId;
  kind: SheetKind;
  label: string;
  eager: boolean;
  priority: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet={sheetSrcSet(grade, kind, "avif")} sizes={SHEET_SIZES} />
      <source type="image/webp" srcSet={sheetSrcSet(grade, kind, "webp")} sizes={SHEET_SIZES} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/exam-pack-media/${grade}-${kind}-640.webp`}
        srcSet={sheetSrcSet(grade, kind, "webp")}
        sizes={SHEET_SIZES}
        alt={sheetAlt(label, kind)}
        width={1200}
        height={1829}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}

function PayActions({ idPrefix }: { idPrefix: string }) {
  return (
    <div className={styles.payActions}>
      <a className="btn btn-ink" href={IG_PAY} target="_blank" rel="noopener noreferrer" id={`${idPrefix}-ig`}>
        私訊 IG {IG_HANDLE}
        <span className="sr-only">（回覆匯款，另開新分頁）</span>
      </a>
      <a className="btn btn-paper" href={FB_URL} target="_blank" rel="noopener noreferrer">
        私訊 FB {FB_NAME}
        <span className="sr-only">（另開新分頁）</span>
      </a>
      <a className="btn btn-paper" href={SHOPEE_URL} target="_blank" rel="noopener noreferrer">
        前往蝦皮賣場
        <span className="sr-only">（紙本，另開新分頁）</span>
      </a>
    </div>
  );
}

export function GradePreview({ initialGrade, initialSrc }: { initialGrade: GradeId; initialSrc: string }) {
  const [grade, setGrade] = useState<GradeId>(initialGrade);
  const [src, setSrc] = useState(initialSrc);
  const [zoom, setZoom] = useState<SheetKind | null>(null);
  const [mounted, setMounted] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const current = EXAM_GRADES.find((g) => g.id === grade) ?? EXAM_GRADES[0];

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setGrade(parseGrade(q.get("grade") ?? ""));
    setSrc(cleanPackSrc(q.get("src") ?? ""));
  }, []);

  useEffect(() => {
    const onPop = () => {
      const next = parseGrade(new URLSearchParams(window.location.search).get("grade") ?? "");
      setGrade(next);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const zoomOpen = zoom !== null;
  useEffect(() => {
    if (!zoomOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("exam-pack-zoom-open");
    const sticky = document.querySelector("[data-exam-sticky]");
    const chrome = [document.querySelector("header"), document.getElementById("main"), document.querySelector("footer"), sticky];
    chrome.forEach((el) => el?.setAttribute("inert", ""));
    if (sticky instanceof HTMLElement) sticky.style.visibility = "hidden";
    const root = dialogRef.current;
    const focusables = () =>
      root
        ? Array.from(root.querySelectorAll<HTMLElement>("button, a[href]")).filter((el) => !el.hasAttribute("disabled"))
        : [];
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setZoom(null);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove("exam-pack-zoom-open");
      chrome.forEach((el) => el?.removeAttribute("inert"));
      if (sticky instanceof HTMLElement) sticky.style.visibility = "";
      document.removeEventListener("keydown", onKey);
      returnFocus.current?.focus();
    };
  }, [zoomOpen]);

  function select(id: GradeId) {
    setGrade(id);
    setZoom(null);
    window.history.replaceState(null, "", gradeHref(id, src));
  }

  function onTabKey(e: ReactKeyboardEvent<HTMLAnchorElement>, index: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? EXAM_GRADES.length - 1 : e.key === "ArrowRight" ? (index + 1) % EXAM_GRADES.length : (index - 1 + EXAM_GRADES.length) % EXAM_GRADES.length;
    const id = EXAM_GRADES[next].id;
    select(id);
    document.getElementById(`${baseId}-tab-${id}`)?.focus();
  }

  function openZoom(kind: SheetKind, el: HTMLElement) {
    returnFocus.current = el;
    setZoom(kind);
  }

  const zoomGrade = hasSheet(grade) ? grade : null;

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="選擇年級">
        {EXAM_GRADES.map((g, index) => {
          const selected = g.id === grade;
          return (
            <a
              key={g.id}
              id={`${baseId}-tab-${g.id}`}
              className={styles.tab}
              data-grade={g.id}
              role="tab"
              href={gradeHref(g.id, src)}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${g.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                select(g.id);
              }}
              onKeyDown={(e) => onTabKey(e, index)}
            >
              {g.label}
            </a>
          );
        })}
      </div>

      {EXAM_GRADES.map((g) => {
        const selected = g.id === grade;
        return (
          <div
            key={g.id}
            id={`${baseId}-panel-${g.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${g.id}`}
            hidden={!selected}
            data-grade={g.id}
            className={styles.panel}
          >
            {g.topic ? (
              <>
                <p className={styles.topic}>{g.topic}</p>
                <p className={styles.hint}>點擊圖片可放大檢視</p>
                <div className={styles.books}>
                  <figure className={styles.book}>
                    <button type="button" className={styles.zoom} onClick={(e) => openZoom("student", e.currentTarget)} aria-label={`放大檢視：${sheetAlt(g.label, "student")}`}>
                      <SheetPicture grade={g.id} kind="student" label={g.label} eager={selected} priority={selected && g.id === initialGrade} />
                    </button>
                    <figcaption>
                      <h3>題目（學生卷試閱）</h3>
                    </figcaption>
                  </figure>
                  <figure className={styles.book}>
                    <button type="button" className={styles.zoom} onClick={(e) => openZoom("solution", e.currentTarget)} aria-label={`放大檢視：${sheetAlt(g.label, "solution")}`}>
                      <SheetPicture grade={g.id} kind="solution" label={g.label} eager={selected} priority={false} />
                    </button>
                    <figcaption>
                      <h3>三欄式家長詳解（破題直覺・完整推導・常見陷阱）</h3>
                    </figcaption>
                  </figure>
                </div>
              </>
            ) : (
              <article className={styles.senior}>
                <p className={styles.kicker}>高三・學測</p>
                <h3 className="display">學測考前猜題卷</h3>
                <p>
                  高三沒有第三次段考加強卷。高三對應的是學測考前猜題卷：數A、數B 各三回，依近年學測命題分布原創，附完整詳解與重點分析。
                </p>
                <p className={styles.seniorPrice}>
                  <strong>單科 NT$599</strong>
                  <span>數A＋數B 合購 NT$1,099</span>
                </p>
                <p className={styles.seniorNote}>
                  私訊 IG（{IG_HANDLE}）或 FB（{FB_NAME}），回覆「匯款」購買電子檔。紙本請至蝦皮賣場購買，下單前請先聊聊確認年級與版本。
                </p>
                <PayActions idPrefix={`${baseId}-h3`} />
              </article>
            )}
          </div>
        );
      })}

      {mounted && zoom && zoomGrade
        ? createPortal(
            <div className={styles.lightbox} onClick={() => setZoom(null)}>
              <div
                ref={dialogRef}
                className={styles.dialog}
                role="dialog"
                aria-modal="true"
                aria-label={`${current.label}試閱放大檢視`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className={styles.toolbar}>
                  <div className={styles.switch} role="group" aria-label="切換學生卷或家長詳解">
                    <button type="button" aria-pressed={zoom === "student"} onClick={() => setZoom("student")}>
                      學生卷
                    </button>
                    <button type="button" aria-pressed={zoom === "solution"} onClick={() => setZoom("solution")}>
                      家長詳解
                    </button>
                  </div>
                  <button type="button" className={styles.close} onClick={() => setZoom(null)}>
                    關閉
                  </button>
                </div>
                <picture>
                  <source type="image/avif" srcSet={`/exam-pack-media/${zoomGrade}-${zoom}-1200.avif`} />
                  <source type="image/webp" srcSet={`/exam-pack-media/${zoomGrade}-${zoom}-1200.webp`} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/exam-pack-media/${zoomGrade}-${zoom}-1200.webp`}
                    alt={sheetAlt(current.label, zoom)}
                    width={1200}
                    height={1829}
                    decoding="async"
                  />
                </picture>
                <p className={styles.zoomCaption}>
                  {current.label}
                  {KIND_LABEL[zoom]}・高解析試閱
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
