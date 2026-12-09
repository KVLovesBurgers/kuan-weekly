import { NextResponse, type NextRequest } from "next/server";
import { lessonSlugForMediaPath } from "@/lib/lesson-preview-files";
import { PREVIEW_COOKIE, readPreviewCookie } from "@/lib/preview-cookie";

/**
 * 試閱 PDF 一定要先留信箱：沒有 kw_sample=1（留信箱後設定）也沒有家長登入 session（kw_parent）
 * 就擋下直連，導回 /sample。預覽圖（.webp/.avif/.png）不經過這裡，維持公開。
 * 週課試看影片另用簽過名的 kw_preview，不接受 kw_sample。
 */
export async function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith("/preview-media/")) return previewMedia(req);
  return samplePdf(req);
}

function samplePdf(req: NextRequest) {
  const lead = req.cookies.get("kw_sample")?.value === "1";
  const parent = Boolean(req.cookies.get("kw_parent")?.value);
  if (lead || parent) {
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }
  const url = req.nextUrl.clone();
  url.pathname = "/sample";
  url.search = "?need=email";
  url.hash = "get";
  return NextResponse.redirect(url, 302);
}

async function previewMedia(req: NextRequest) {
  const slug = lessonSlugForMediaPath(req.nextUrl.pathname);
  const session = slug ? await readPreviewCookie(req.cookies.get(PREVIEW_COOKIE)?.value) : null;
  if (session) {
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("CDN-Cache-Control", "no-store");
    res.headers.set("Vercel-CDN-Cache-Control", "no-store");
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }
  const url = req.nextUrl.clone();
  url.pathname = slug ? `/preview/${slug}` : "/preview";
  url.search = "?need=email";
  url.hash = "get";
  const res = NextResponse.redirect(url, 302);
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/samples/:path*.pdf", "/preview-media/:path*.mp4"],
};
