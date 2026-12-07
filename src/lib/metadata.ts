import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/site.config";

type PageMeta = {
  /** Without the site name; the root layout’s template appends it. */
  title: string;
  description: string;
  /** Path on this site, starting with "/". */
  path: string;
  /** Set when the title already names the site, so the template is skipped. */
  absoluteTitle?: boolean;
  article?: { published: string; updated: string };
  /** false keeps the page out of search indexes (the 404 helper page). */
  index?: boolean;
};

/**
 * Metadata for one page: its own title, description and canonical, plus the
 * share image. A page that sets `openGraph` replaces the root layout’s block
 * entirely, so every page goes through here to keep the image.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  article,
  index = true,
}: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const shareTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": absoluteUrl("/feed.xml") },
    },
    robots: index ? undefined : { index: false, follow: true },
    openGraph: {
      title: shareTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: article ? "article" : "website",
      ...(article
        ? { publishedTime: article.published, modifiedTime: article.updated }
        : {}),
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name}: ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
