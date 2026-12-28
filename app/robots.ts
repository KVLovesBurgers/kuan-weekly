import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/dashboard", "/api/", "/files/", "/pdf/", "/login/verify", "/subscribe/", "/archive/", "/preview-media/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
