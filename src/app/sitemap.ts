import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/wordpress";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const routes = [
    { path: "/", priority: 1.0 },
    { path: "/services/", priority: 0.9 },
    { path: "/fleet/", priority: 0.9 },
    { path: "/about/", priority: 0.8 },
    { path: "/enquire/", priority: 0.9 },
    { path: "/privacy-policy/", priority: 0.5 },
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route.priority,
  }));
}
