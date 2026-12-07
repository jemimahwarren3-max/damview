import type { MetadataRoute } from "next";
import { SITE_URL, WEBSITE_NAV } from "@/lib/constants";
import { getAllPostSlugs } from "@/lib/data/blog";

type SitemapEntry = MetadataRoute.Sitemap[number];

const PAGE_PRIORITIES: Record<string, { priority: number; changeFrequency: SitemapEntry["changeFrequency"] }> = {
  "/": { priority: 1.0, changeFrequency: "weekly" },
  "/accommodation": { priority: 0.9, changeFrequency: "weekly" },
  "/events": { priority: 0.9, changeFrequency: "weekly" },
  "/blog": { priority: 0.8, changeFrequency: "weekly" },
  "/restaurant": { priority: 0.8, changeFrequency: "monthly" },
  "/gym": { priority: 0.8, changeFrequency: "monthly" },
  "/activities": { priority: 0.8, changeFrequency: "monthly" },
  "/damside": { priority: 0.8, changeFrequency: "monthly" },
  "/contact": { priority: 0.8, changeFrequency: "monthly" },
  "/gallery": { priority: 0.7, changeFrequency: "weekly" },
  "/about": { priority: 0.6, changeFrequency: "monthly" },
};

const EXTRA_PAGES = ["/guest-centre"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [...WEBSITE_NAV.map((item) => item.href), ...EXTRA_PAGES];
  const staticEntries: MetadataRoute.Sitemap = pages.map((href) => {
    const config = PAGE_PRIORITIES[href] ?? { priority: 0.6, changeFrequency: "monthly" as const };
    return {
      url: `${SITE_URL}${href}`,
      lastModified: new Date(),
      changeFrequency: config.changeFrequency,
      priority: config.priority,
    };
  });

  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const slugs = await getAllPostSlugs();
    blogEntries = slugs.map((slug) => ({
      url: `${SITE_URL}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch {
    // blog table not yet created — skip
  }

  return [...staticEntries, blogEntries.length ? { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 } : null, ...blogEntries].filter(Boolean) as MetadataRoute.Sitemap;
}