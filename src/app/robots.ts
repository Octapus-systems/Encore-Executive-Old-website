import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/wordpress";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/thank-you/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
