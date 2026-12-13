import type { Metadata } from "next";
import type { WpPageData } from "@/data/site-content";
import { getSiteUrl, resolveMediaUrl } from "@/lib/wordpress";

interface PageSeoOptions {
  path: string;
  wpPage: WpPageData | null;
  fallbackTitle: string;
  fallbackDescription: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  path,
  wpPage,
  fallbackTitle,
  fallbackDescription,
  noIndex = false,
}: PageSeoOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
  const canonicalUrl = `${siteUrl}${normalizedPath}`;
  const yoast = wpPage?.yoastHeadJson;

  const title = yoast?.title || fallbackTitle;
  const description = yoast?.description || yoast?.og_description || fallbackDescription;
  const ogTitle = yoast?.og_title || title;
  const ogDescription = yoast?.og_description || description;
  const ogImages = yoast?.og_image?.length
    ? yoast.og_image.map((img) => ({
        url: img.url,
        width: img.width,
        height: img.height,
      }))
    : [
        {
          url: resolveMediaUrl("/wp-content/uploads/2024/08/5-exec-travel-portrait.jpg"),
        },
      ];

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: yoast?.robots?.index !== "noindex",
          follow: yoast?.robots?.follow !== "nofollow",
        },
    openGraph: {
      type: "website",
      locale: yoast?.og_locale || "en_US",
      url: canonicalUrl,
      siteName: yoast?.og_site_name || "Encore Executive Travel",
      title: ogTitle,
      description: ogDescription,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: ogImages.map((i) => i.url),
    },
  };
}

export function rewriteSchemaUrls(
  schema: Record<string, unknown> | undefined,
  cmsBaseUrl: string,
  siteUrl: string
): Record<string, unknown> | null {
  if (!schema) return null;
  const json = JSON.stringify(schema);
  const replaced = json.replace(
    new RegExp(
      `https?:\\/\\/(localhost:8080|127\\.0\\.0\\.1:8080|(?:staging\\.|cms\\.)?encoreexecutive\\.co\\.uk)`,
      "gi"
    ),
    (match) => {
      return match.includes("/wp-content/") ? cmsBaseUrl : siteUrl;
    }
  );
  try {
    return JSON.parse(replaced) as Record<string, unknown>;
  } catch {
    return schema;
  }
}
