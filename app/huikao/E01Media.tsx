"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./huikao.module.css";

/**
 * 正片與題本預覽在捲到畫面裡才掛上網址。
 * 播放器仍用 preload="metadata"：只先取片長與尺寸，不先下完整支影片。
 * 首屏因此不會跟字型搶頻寬。
 */
function useWhenVisible<T extends Element>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        io.disconnect();
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);
  return [ref, visible] as const;
}

export function E01Player({ src, poster, label }: { src: string; poster: string; label: string }) {
  const [ref, visible] = useWhenVisible<HTMLVideoElement>();
  useEffect(() => {
    if (visible) ref.current?.load();
  }, [visible, ref]);
  return (
    <video
      ref={ref}
      className={styles.player}
      controls
      playsInline
      preload="metadata"
      poster={visible ? poster : undefined}
      width={1920}
      height={1080}
      aria-label={label}
    >
      {visible ? <source src={src} type="video/mp4" /> : null}
    </video>
  );
}

const SIZES = "(max-width: 900px) calc(100vw - 68px), 500px";

export function E01Sheet({ stem, alt, caption }: { stem: string; alt: string; caption: string }) {
  const [ref, visible] = useWhenVisible<HTMLElement>();
  const full = `/huikao-media/${stem}`;
  return (
    <figure ref={ref} className={styles.sheet}>
      {visible ? (
        <picture>
          <source type="image/avif" srcSet={`${full}-480.avif 480w, ${full}-640.avif 640w, ${full}.avif 900w`} sizes={SIZES} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${full}.webp`}
            srcSet={`${full}-480.webp 480w, ${full}-640.webp 640w, ${full}.webp 900w`}
            sizes={SIZES}
            alt={alt}
            width={900}
            height={1273}
            decoding="async"
          />
        </picture>
      ) : (
        <div className={styles.sheetHold} />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
