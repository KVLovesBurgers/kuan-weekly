import type { ReactNode } from "react";
import type { Metadata } from "next";
import { SITE } from "@/lib/config";

const TITLE = "第三次段考加強卷免費試閱｜吳寬數學";
const DESCRIPTION =
  "吳寬老師依照各校第三次段考範圍精選偏難題。學生卷可試閱，家長詳解含破題直覺、完整推導、常見陷阱。單級 NT$99，國一到高二全套 NT$399。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/exam-pack" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/exam-pack",
    siteName: SITE.offering,
    locale: "zh_TW",
    type: "website",
    images: [{ url: "/og.png", width: 1280, height: 720, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

const GRADE_BOOT = `(function(){var g=new URLSearchParams(location.search).get("grade")||"g7";if(g!=="g7"&&g!=="g8"&&g!=="g9"&&g!=="h1"&&g!=="h2"&&g!=="h3")g="g7";document.documentElement.setAttribute("data-exam-grade",g);})();`;

export default function ExamPackLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: GRADE_BOOT }} />
      {children}
    </>
  );
}
