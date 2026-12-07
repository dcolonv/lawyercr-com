import type { MetadataRoute } from "next";
import { crawlers } from "@/data/crawlers";
import { absoluteUrl, siteConfig } from "@/site.config";

/**
 * Everything may be crawled. AI search and user-fetch crawlers are named so
 * the choice is visible; training crawlers follow the switch in
 * site.config.ts. A crawler with its own group ignores the "*" group, so a
 * Disallow added for everyone has to be repeated in the named groups.
 */
export default function robots(): MetadataRoute.Robots {
  const tokens = (purposes: string[]) =>
    crawlers.filter((crawler) => purposes.includes(crawler.purpose)).map((crawler) => crawler.token);
  const training = tokens(["training"]);

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: tokens(["search", "user"]), allow: "/" },
      siteConfig.crawlers.allowAiTraining
        ? { userAgent: training, allow: "/" }
        : { userAgent: training, disallow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
