import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE, SOCIAL } from "@/lib/config";
import { Analytics } from "@vercel/analytics/next";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { ZhValidation } from "@/components/ZhValidation";
import { LateFonts } from "@/components/LateFonts";
import { Suspense } from "react";
import { FirstTouch } from "@/components/FirstTouch";

const GA_MEASUREMENT_ID = "G-7NQ3TSFYX8";

// 字型拆三份：內文 400（public/fonts，全站用字，唯一 preload）、粗體 500–700（只含粗體出現過的字）、標題襯線（只含標題用字）。後兩份由 LateFonts 在 load 之後才載。
// 內文兩份的 @font-face 在 globals.css；子集外的字會逐字落到後面的系統字型。

const title = "寬數週練＋週課｜國中數學每週練習與單元週課｜吳寬老師";
const description =
  "吳寬老師的週練＋週課。週練每週依學校進度給學生題本與家長解答；週課把單元拆成 4 段影片。國一到國三可合購，也可以只訂週練。";

export const metadata: Metadata = {
  title,
  verification: { google: "SOkVAhLs7t2aSY_ar60dISeEnJbcfYg4mHM8b8gUIeQ" },
  description,
  keywords: [
    "國中數學",
    "高中數學",
    "數學每週練習",
    "數學題本",
    "數學講義",
    "段考數學",
    "會考數學",
    "學測數學",
    "家長解答",
    "吳寬老師",
    "寬數週練",
    "寬數週課",
    "數學週課",
  ],
  metadataBase: new URL("https://kuan-weekly.vercel.app"),
  alternates: { canonical: "/" },
  applicationName: SITE.offering,
  authors: [{ name: "吳寬老師" }],
  openGraph: {
    title: "寬數週練＋週課｜國中數學每週練習與單元週課（吳寬老師）",
    description: "週練每週給學生題本與家長解答；週課把單元拆成 4 段影片。國一到國三可合購，也可以只訂週練。",
    url: "https://kuan-weekly.vercel.app",
    siteName: SITE.offering,
    locale: "zh_TW",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1280,
        height: 720,
        alt: "寬數週練｜觀念拆細，路才走得穩",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "寬數週練＋週課｜國中數學每週練習與單元週課",
    description: "週練每週給題本與家長解答；週課一堂四段影片。可合購，也可以只訂週練。",
    images: ["/og.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.offering,
  url: SITE.url,
  description,
  image: `${SITE.url}/og.png`,
  areaServed: "TW",
  founder: {
    "@type": "Person",
    name: SITE.teacher,
    jobTitle: "數學老師",
    alumniOf: "國立陽明交通大學 應用數學系",
  },
  sameAs: [SOCIAL.instagramUrl, SOCIAL.facebookUrl, SOCIAL.youtubeChannelUrl],
};

export const viewport: Viewport = {
  themeColor: "#0f1419",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <head>
        <link rel="preload" href="/fonts/noto-sans-tc-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Suspense fallback={null}><FirstTouch /></Suspense>
        {children}
        <Analytics />
        <AnalyticsEvents />
        <ZhValidation />
        <LateFonts />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var id=${JSON.stringify(GA_MEASUREMENT_ID)};var evs=["scroll","pointerdown","keydown","touchstart"];var started=false;function load(){if(started)return;started=true;evs.forEach(function(ev){window.removeEventListener(ev,load);});window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+id;s.onload=function(){gtag("js",new Date());gtag("config",id);};document.head.appendChild(s);}evs.forEach(function(ev){window.addEventListener(ev,load,{once:true,passive:true});})})();`,
          }}
        />
      </body>
    </html>
  );
}
