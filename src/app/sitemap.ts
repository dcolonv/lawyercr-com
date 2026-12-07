import type { MetadataRoute } from "next";
import { sitePages } from "@/lib/site-pages";
import { absoluteUrl } from "@/site.config";

/** Every indexable page, from the same list llms.txt uses. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages().map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.lastModified,
  }));
}
