import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DiagCta } from "@/components/DiagCta";
import { UnitTrialLink } from "@/components/UnitTrialLink";
import { TrackView } from "@/components/Tracking";
import { VideoPracticeList } from "@/components/VideoPracticeList";
import { liveUnitPacks } from "@/lib/unit-packs";
import { KIND_ORDER, videoRows, GRADE_ORDER } from "@/lib/video-practice";
import { previewHref } from "@/lib/lesson-preview";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "影片練習題：用影片編號找題目，每份附解答｜Saber數學",
  description: "看完 Saber數學 的短影片，想再多練幾題？輸入影片編號或標題，就能開啟那支影片對應的練習題 PDF，每份都附解答。",
  alternates: { canonical: "/videos-practice" },
  openGraph: {
    title: "影片練習題｜Saber數學",
    description: "用影片編號或標題，找到那支影片對應的練習題。每份都附解答。",
    url: "/videos-practice",
    siteName: "Saber數學",
    locale: "zh_TW",
    type: "website",
    images: [{ url: "/units/units-og.png", width: 1200, height: 630, alt: "Saber數學 影片練習題" }],
  },
};

// 靜態＋ISR：每 60 秒重算，新影片的練習題在 publishAt 後一分鐘內出現（與 /units 相同）。
export const revalidate = 60;

export default function VideosPracticePage() {
  const now = new Date();
  const rows = videoRows(now);
  const kinds = KIND_ORDER.map((k) => ({ key: k, n: rows.filter((r) => r.kind === k).length }))
    .filter((k) => k.n > 0)
    .map((k) => ({ key: k.key, label: `${k.key}（${k.n}）` }));
  const grades = GRADE_ORDER.map((g) => ({ key: g, n: rows.filter((r) => r.grade === g).length }))
    .filter((g) => g.n > 0)
    .map((g) => ({ key: g.key, label: `${g.key}（${g.n}）` }));
  // 單元順序照 /units（liveUnitPacks 的順序），只列目前有影片練習題的單元。
  const units = liveUnitPacks(now)
    .map((u) => ({ key: u.slug, n: rows.filter((r) => r.unit === u.slug).length, title: u.title }))
    .filter((u) => u.n > 0)
    .map((u) => ({ key: u.key, label: `${u.title}（${u.n}）` }));
  const site = SITE.url;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "影片練習題",
      description: "看完 Saber數學 的短影片，用影片編號或標題找到對應的練習題，每份都附解答。",
      url: `${site}/videos-practice`,
      inLanguage: "zh-TW",
      isAccessibleForFree: true,
      isPartOf: { "@type": "WebSite", name: "寬數週練", url: site },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "寬數週練", item: site },
        { "@type": "ListItem", position: 2, name: "影片練習題", item: `${site}/videos-practice` },
      ],
    },
  ];

  return (
    <>
      <Header />
      <Suspense fallback={null}>
        <TrackView kind="units_view" target="videos-practice" />
      </Suspense>
      <main id="main" className="section practice-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        <div className="wrap" style={{ maxWidth: 760 }}>
          <p className="kicker">Saber數學</p>
          <h1 className="display practice-title">影片練習題</h1>
          <p className="muted" style={{ marginTop: 8 }}>
            看完影片想再多練幾題？找到影片編號（標題上的 # 數字）或標題，按「開啟練習題」就是那支影片的同類題目，每份都附解答。先自己寫寫看再對答案。
          </p>
          <p style={{ margin: "10px 0 0", fontSize: 15 }}>
            想照單元系統地練？
            <Link href="/units" className="practice-cta-link">看依單元整理的完整清單</Link>
          </p>

          <div className="practice-promo">
            <p>
              <strong>練習題都免費。</strong>想每週固定練一份這種附詳解的題本，可以看看寬數週練＋週課，或先免費試閱（留信箱即可下載）：
            </p>
            <p className="practice-promo-links">
              <Link href={previewHref("", "videos-top")} className="practice-cta-link">看週課第一段</Link>
              {([
                ["jh", "國中試閱"],
                ["gsat", "學測試閱"],
                ["sat", "SAT 講義試閱"],
              ] as const).map(([t, label]) => (
                <Suspense key={t} fallback={<Link href={`/sample?track=${t}&src=videos-top`} className="practice-cta-link">{label}</Link>}>
                  <UnitTrialLink base="videos-top" track={t} label={label} />
                </Suspense>
              ))}
            </p>
          </div>

          <section aria-label="補發練習，直接下載">
            <h2 className="display" style={{ fontSize: 22, margin: "22px 0 8px" }}>補發練習</h2>
            <p className="muted" style={{ margin: "0 0 12px" }}>
              這兩份從這裡直接開啟 PDF。尚未併入下方自動清單，也還沒有對應的單元頁。
            </p>
            <ul className="vp-list">
              <li className="card vp-card">
                <div className="vp-meta">
                  <strong className="vp-no">國一第三次段考／期末</strong>
                </div>
                <h3 className="display">一元一次方程式含參數</h3>
                <p className="vp-tags">
                  <span className="badge">國一</span>
                </p>
                <a className="btn btn-ink vp-btn" href="/pdf/catchup-g7-lineq-param-practice.pdf" target="_blank" rel="noopener">
                  開啟練習題（附解答）
                </a>
              </li>
              <li className="card vp-card">
                <div className="vp-meta">
                  <strong className="vp-no">學測等差級數</strong>
                </div>
                <h3 className="display">前 n 項和與一般項</h3>
                <p className="vp-tags">
                  <span className="badge">高一</span>
                </p>
                <a className="btn btn-ink vp-btn" href="/pdf/catchup-gsat-arith-sum-practice.pdf" target="_blank" rel="noopener">
                  開啟練習題（附解答）
                </a>
              </li>
            </ul>
          </section>

          <VideoPracticeList rows={rows} kinds={kinds} units={units} grades={grades} />

          <p className="muted" style={{ marginTop: 28, fontSize: 14 }}>
            找不到影片？在影片底下留言編號或單元名稱，會排進下一批。新影片的練習題會在影片公開時一起加進來。
          </p>

          <DiagCta src="videos-diag" />

          <div className="practice-cta">
            <p className="muted">想每週固定練一份這種有詳解的題目，可以看看寬數週練＋週課。</p>
            <p style={{ margin: "0 0 4px" }}>
              <Link href={previewHref("", "videos")} className="practice-cta-link">看週課第一段</Link>
            </p>
            <Suspense fallback={<Link href="/sample?src=videos" className="practice-cta-link">免費試閱一週題本</Link>}>
              <UnitTrialLink base="videos" />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
