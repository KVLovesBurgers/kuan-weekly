import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DiagCta } from "@/components/DiagCta";
import { UnitTrialLink } from "@/components/UnitTrialLink";
import { ShareToParents } from "@/components/ShareToParents";
import { TrackView } from "@/components/Tracking";
import { PackCard, SheetCard } from "@/components/UnitSheets";
import { hasLesson, hasLivePack, liveUnitPacks, unitSheets } from "@/lib/unit-packs";
import { previewHref } from "@/lib/lesson-preview";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "免費練習題與單元包：依單元找題目，每份附解答｜Saber數學",
  description: "Saber數學 免費練習題，依單元整理：乘法公式、三角函數、指數與對數、向量、排列組合與機率、Digital SAT 等。每份都有題目和解答。",
  alternates: { canonical: "/units" },
  openGraph: {
    title: "免費練習題與單元包｜Saber數學",
    description: "卡在哪個單元，就從那個單元開始練。每份都有題目和解答。",
    url: "/units",
    siteName: "Saber數學",
    locale: "zh_TW",
    type: "website",
    images: [{ url: "/units/units-og.png", width: 1200, height: 630, alt: "Saber數學 免費練習題・單元包" }],
  },
  twitter: { card: "summary_large_image", images: ["/units/units-og.png"] },
};

// 靜態＋ISR：每 60 秒重算，新練習題在 publishAt 後一分鐘內出現。src 追蹤在瀏覽器端讀。
export const revalidate = 60;

const LEVELS = ["國中", "高中", "SAT"] as const;

export default function UnitsPage() {
  const now = new Date();
  const units = liveUnitPacks(now).map((u) => ({ u, sheets: unitSheets(u.slug, now), pack: hasLivePack(u, now) }));
  const total = units.reduce((n, x) => n + x.sheets.length + (x.pack ? 1 : 0), 0);
  const site = SITE.url;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "免費練習題・單元包",
      description: "Saber數學 免費練習題，依單元整理，每份都有題目和解答。",
      url: `${site}/units`,
      inLanguage: "zh-TW",
      isAccessibleForFree: true,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: units.length,
        itemListElement: units.map(({ u }, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: u.title,
          url: `${site}/units/${u.slug}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "寬數週練", item: site },
        { "@type": "ListItem", position: 2, name: "免費練習題・單元包", item: `${site}/units` },
      ],
    },
  ];

  return (
    <>
      <Header />
      <Suspense fallback={null}>
        <TrackView kind="units_view" />
      </Suspense>
      <main id="main" className="section practice-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        <div className="wrap" style={{ maxWidth: 760 }}>
          <p className="kicker">Saber數學</p>
          <h1 className="display practice-title">免費練習題・單元包</h1>
          <p className="muted" style={{ marginTop: 8 }}>
            影片裡提到的練習題都在這裡，依單元整理，目前共 {units.length} 個單元、{total} 份。每份都有題目和解答，先自己寫再對答案。
          </p>

          <p className="video-entry">
            <strong>剛看完影片？</strong>
            <Link href="/videos-practice" className="practice-cta-link">用影片編號或標題找那支影片的練習題</Link>
          </p>

          <ul className="unit-jump" aria-label="單元">
            {units.map(({ u, sheets, pack }) => (
              <li key={u.slug}>
                <a href={`#${u.slug}`}>
                  {u.title}（{sheets.length + (pack ? 1 : 0) || (hasLesson(u) ? "詳解" : 0)}）
                </a>
              </li>
            ))}
          </ul>

          {LEVELS.map((lv) => {
            const list = units.filter((x) => x.u.level === lv);
            if (!list.length) return null;
            return (
              <div key={lv}>
                <p className="unit-level">{lv}</p>
                {list.map(({ u, sheets, pack }) => (
                  <section key={u.slug} id={u.slug} className="unit-section">
                    <div className="unit-section-head">
                      <h2 className="display">{u.title}</h2>
                      <Link href={`/units/${u.slug}`} className="practice-cta-link" style={{ fontSize: 14 }}>
                        單元頁・傳給爸媽
                      </Link>
                    </div>
                    <p className="muted" style={{ margin: "6px 0 0", fontSize: 15 }}>{u.topic}</p>
                    {sheets.length + (pack ? 1 : 0) > 0 ? (
                      <ul className="practice-list" style={{ marginTop: 12 }}>
                        {pack && <PackCard u={u} />}
                        {sheets.map((s) => (
                          <SheetCard key={s.driveId} unit={u.slug} s={s} />
                        ))}
                      </ul>
                    ) : (
                      <p style={{ margin: "10px 0 0", fontSize: 15 }}>
                        <Link href={`/units/${u.slug}`} className="practice-cta-link">看網頁上的題目與完整詳解</Link>
                      </p>
                    )}
                  </section>
                ))}
              </div>
            );
          })}

          <p className="muted" style={{ marginTop: 28, fontSize: 14 }}>
            沒有你要的單元？在影片底下留言單元名稱，會排進下一批。新影片的練習題會在影片公開時一起加進來。
          </p>

          <DiagCta src="units-diag" />

          <ShareToParents path="/units" />

          <div className="practice-cta">
            <p className="muted">想每週固定練一份這種有詳解的題目，可以看看寬數週練＋週課。</p>
            <p style={{ margin: "0 0 4px" }}>
              <Link href={previewHref("", "units")} className="practice-cta-link">看週課第一段</Link>
            </p>
            <Suspense fallback={<Link href="/sample?src=units" className="practice-cta-link">免費試閱一週題本</Link>}>
              <UnitTrialLink base="units" />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
