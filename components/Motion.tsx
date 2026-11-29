"use client";

import { useEffect } from "react";

/**
 * 首頁動效（2026-11-29 核准）：
 * - 標記主視覺標題已播過，同一次造訪內回到首頁不再重播。
 * - [data-reveal] 區塊捲到時輕輕上浮一次；已在畫面內、沒 JS、開啟減少動態時都直接顯示。
 * - 讓 iOS 的 :active 生效（手機輕點卡片時輕抬）。
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const t = window.setTimeout(() => root.setAttribute("data-hero-played", ""), 700);
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | null = null;
    if (!reduce && "IntersectionObserver" in window) {
      const vh = window.innerHeight;
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
        (el) => el.getBoundingClientRect().top > vh * 0.9,
      );
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add("rv-in");
            io?.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      for (const el of els) {
        el.classList.add("rv");
        io.observe(el);
      }
    }
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("touchstart", noop);
      io?.disconnect();
    };
  }, []);
  return null;
}
