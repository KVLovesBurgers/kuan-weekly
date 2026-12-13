import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/": ["./data/NotoSansCJKtc-Regular.ttf"],
    // 7 天試用 PDF 不放 public/，由 /trial/[token]/[file] 檢查日期後才送出。
    "/trial/[token]/[file]": ["./trial-packs/*.pdf"],
  },
  // /practice 已併入 /units：舊網址（含 DM 裡的連結與 ?src=）永久轉址。public/practice/*.pdf 檔案照常可開。
  async redirects() {
    return [
      { source: "/practice", destination: "/units", permanent: true },
      { source: "/practice/:path((?!.*\\.pdf$).*)", destination: "/units", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // 試閱縮圖與 OG 圖：瀏覽器快取 1 天，CDN 快取 7 天並背景更新（檔名不帶 hash，所以不設 immutable）。
        source: "/:file(og\\.png|samples/.*\\.(?:webp|png))",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" }],
      },
      {
        // 練習題 PDF：直接由站上提供，CDN 快取 7 天。
        source: "/:dir(sheets|fonts)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" }],
      },
      {
        source: "/preview-media/:file*.webp",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" }],
      },
      {
        // 會考課 E01 封面、題本預覽、PDF：檔名不帶內容雜湊的圖與 PDF 不設 immutable。
        source: "/huikao-media/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" }],
      },
      {
        // 段考加強卷試閱圖：檔名不帶內容雜湊，不設 immutable。
        source: "/exam-pack-media/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" }],
      },
      {
        // 試看影片不進共用快取。真正的鎖在 middleware 的 kw_preview。
        source: "/preview-media/:file*.mp4",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
