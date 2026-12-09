import styles from "@/app/preview/preview.module.css";

export function PreviewCover({
  src,
  alt,
  href,
  label,
  priority = false,
}: {
  src: string;
  alt: string;
  href?: string;
  label: string;
  priority?: boolean;
}) {
  const frame = (
    <>
      <img
        src={src}
        alt={alt}
        width={1280}
        height={720}
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
        loading={priority ? "eager" : "lazy"}
      />
      <span className={styles.play} aria-hidden="true">
        <svg width="22" height="26" viewBox="0 0 22 26" fill="currentColor">
          <path d="M21 13 1 25V1l20 12Z" />
        </svg>
      </span>
      <span className="sr-only">{label}</span>
    </>
  );
  if (href) {
    return (
      <a className={styles.stage} href={href}>
        {frame}
      </a>
    );
  }
  return <div className={styles.stage}>{frame}</div>;
}
