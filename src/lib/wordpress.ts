import { cache } from "react";
import {
  DEFAULT_MENUS,
  type NavMenuItem,
  type SiteMenus,
  type WpPageData,
  type YoastHeadJson,
} from "@/data/site-content";

const IS_DEV = process.env.NODE_ENV !== "production";

const WP_API_URL = (
  process.env.WORDPRESS_API_URL || (IS_DEV ? "http://localhost:8080/wp-json" : "")
).replace(/\/+$/, "");

const WP_BASE_URL = (
  process.env.WORDPRESS_BASE_URL ||
  (WP_API_URL ? WP_API_URL.replace(/\/wp-json$/, "") : "https://encoreexecutive.co.uk")
).replace(/\/+$/, "");

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://encoreexecutive.co.uk"
).replace(/\/+$/, "");

export function getSiteUrl(): string {
  return SITE_URL;
}

export function getWordPressBaseUrl(): string {
  return WP_BASE_URL;
}

const BUNDLED_MEDIA_PATHS = new Set<string>([
  "/wp-content/uploads/2024/05/favicon1.png",
  "/wp-content/uploads/2024/08/1-Airport-Transfers-portrait.jpg",
  "/wp-content/uploads/2024/08/2-event-chauffeur-portrait.jpg",
  "/wp-content/uploads/2024/08/3-corporate-travel-portrait-1-1.jpg",
  "/wp-content/uploads/2024/08/4-Wedding-Chauffeur-portrait-1.jpg",
  "/wp-content/uploads/2024/08/5-exec-travel-portrait.jpg",
  "/wp-content/uploads/2024/08/airport-transfers.jpg",
  "/wp-content/uploads/2024/08/corporate-travel.jpg",
  "/wp-content/uploads/2024/08/ee-logo.png",
  "/wp-content/uploads/2024/08/event-chauffeur.jpg",
  "/wp-content/uploads/2024/08/executive-travel.jpg",
  "/wp-content/uploads/2024/08/s-class.png",
  "/wp-content/uploads/2024/08/wedding-chauffeur.jpg",
  "/wp-content/uploads/2024/10/cropped-favicon-512x512-1.png",
  "/wp-content/uploads/2025/07/WhatsApp-Image-2025-07-07-at-21.46.37_48419d84-1.jpg",
  "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.24-1.jpeg",
  "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.25-1.jpeg",
  "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.25-2-1.jpeg",
  "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.25-2.jpeg",
  "/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-18-at-23.54.25-6.jpeg",
]);

/**
 * Resolve a WordPress media path (e.g. "/wp-content/uploads/..." or full URL)
 * to bundled local static files in public/ (for instant Vercel/local serving)
 * or the configured WordPress origin for unbundled CMS uploads.
 */
export function resolveMediaUrl(urlOrPath: string): string {
  if (!urlOrPath) return "";
  const relative = urlOrPath.replace(
    /^https?:\/\/(localhost:8080|127\.0\.0\.1:8080|(?:staging\.|cms\.)?encoreexecutive\.co\.uk)/i,
    ""
  );
  if (relative.startsWith("/wp-content/")) {
    if (BUNDLED_MEDIA_PATHS.has(relative) || WP_BASE_URL === SITE_URL) {
      return relative;
    }
    return `${WP_BASE_URL}${relative}`;
  }
  return urlOrPath.replace(
    /^https?:\/\/(localhost:8080|127\.0\.0\.1:8080|(?:staging\.|cms\.)?encoreexecutive\.co\.uk)/i,
    WP_BASE_URL
  );
}

/**
 * Normalize internal WordPress menu/content links to relative Next.js routes.
 */
export function normalizeInternalPath(rawUrl: string): string {
  if (!rawUrl) return "/";
  const stripped = rawUrl.replace(
    /^https?:\/\/(localhost:8080|127\.0\.0\.1:8080|(?:staging\.|cms\.)?encoreexecutive\.co\.uk)/i,
    ""
  );
  if (stripped.startsWith("http://") || stripped.startsWith("https://") || stripped.startsWith("tel:") || stripped.startsWith("mailto:")) {
    return stripped;
  }
  const [pathPart, hashPart] = stripped.split("#");
  const normalizedPath = pathPart === "" || pathPart === "/" ? "/" : `${pathPart.replace(/\/+$/, "")}/`;
  return hashPart ? `${normalizedPath}#${hashPart}` : normalizedPath;
}

function buildMenuTree(flatItems: NavMenuItem[]): NavMenuItem[] {
  const map = new Map<number, NavMenuItem>();
  const roots: NavMenuItem[] = [];

  const sorted = [...flatItems].sort((a, b) => a.order - b.order);
  for (const item of sorted) {
    map.set(item.id, {
      ...item,
      url: normalizeInternalPath(item.url),
      children: [],
    });
  }

  for (const item of sorted) {
    const node = map.get(item.id)!;
    if (item.parentId && map.has(item.parentId)) {
      map.get(item.parentId)!.children!.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}

interface RawWpPageResponse {
  id: number;
  slug: string;
  title?: { rendered?: string };
  content?: { rendered?: string };
  yoast_head_json?: YoastHeadJson;
}

function rewriteYoastUrls(yoast?: YoastHeadJson): YoastHeadJson | undefined {
  if (!yoast) return undefined;
  const rewriteFrontend = (val?: string) =>
    val
      ? val.replace(
          /^https?:\/\/(localhost:8080|127\.0\.0\.1:8080|(?:staging\.|cms\.)?encoreexecutive\.co\.uk)/i,
          SITE_URL
        )
      : val;

  const rewriteMedia = (val?: string) => (val ? resolveMediaUrl(val) : val);

  return {
    ...yoast,
    canonical: rewriteFrontend(yoast.canonical),
    og_url: rewriteFrontend(yoast.og_url),
    og_image: yoast.og_image?.map((img) => ({
      ...img,
      url: rewriteMedia(img.url) || img.url,
    })),
  };
}

export const getAllWpPages = cache(async (): Promise<Record<string, WpPageData>> => {
  if (!WP_API_URL) return {};
  try {
    const res = await fetch(`${WP_API_URL}/wp/v2/pages?per_page=50&_fields=id,slug,title,content,yoast_head_json`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return {};
    const list = (await res.json()) as RawWpPageResponse[];
    const map: Record<string, WpPageData> = {};
    for (const p of list) {
      map[p.slug] = {
        id: p.id,
        slug: p.slug,
        title: p.title?.rendered || p.slug,
        contentHtml: p.content?.rendered || "",
        yoastHeadJson: rewriteYoastUrls(p.yoast_head_json),
      };
    }
    return map;
  } catch {
    return {};
  }
});

export const getWpPageBySlug = cache(async (slug: string): Promise<WpPageData | null> => {
  const pages = await getAllWpPages();
  return pages[slug] || null;
});

export const getSiteMenus = cache(async (): Promise<SiteMenus> => {
  if (!WP_API_URL) return DEFAULT_MENUS;
  try {
    const res = await fetch(`${WP_API_URL}/encore/v1/menus`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return DEFAULT_MENUS;
    const raw = (await res.json()) as Record<string, NavMenuItem[]>;
    return {
      header: raw.header?.length ? buildMenuTree(raw.header) : DEFAULT_MENUS.header,
      "header-mobile": raw["header-mobile"]?.length
        ? buildMenuTree(raw["header-mobile"])
        : DEFAULT_MENUS["header-mobile"],
      "services-footer": raw["services-footer"]?.length
        ? buildMenuTree(raw["services-footer"])
        : DEFAULT_MENUS["services-footer"],
      "misc-footer": raw["misc-footer"]?.length
        ? buildMenuTree(raw["misc-footer"])
        : DEFAULT_MENUS["misc-footer"],
    };
  } catch {
    return DEFAULT_MENUS;
  }
});
