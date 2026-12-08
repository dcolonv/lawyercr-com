import type { Firm } from "@/data/firm-types";
import { absoluteUrl, siteConfig } from "@/site.config";

/** JSON-LD builders. Only facts that are visible on the page go in. */

export const organizationId = `${siteConfig.url}/#organization`;
export const websiteId = `${siteConfig.url}/#website`;

export function organization(): Record<string, unknown> {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/apple-icon"),
    email: siteConfig.contactEmail,
  };
}

export function website(): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": organizationId },
  };
}

export function breadcrumbs(trail: { href: string; label: string }[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.href),
    })),
  };
}

/** A list of firms as an ItemList of LegalService entries, in the order shown. */
export function firmList(name: string, path: string, list: readonly Firm[]): Record<string, unknown> {
  return {
    "@type": "ItemList",
    name,
    url: absoluteUrl(path),
    numberOfItems: list.length,
    itemListElement: list.map((firm, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "LegalService",
        name: firm.name,
        url: firm.website,
        ...(firm.contact?.phone ? { telephone: firm.contact.phone } : {}),
        ...(firm.offices.length > 0
          ? {
              address: firm.offices.map((office) => ({
                "@type": "PostalAddress",
                addressLocality: office.city,
                addressCountry: "CR",
              })),
            }
          : {}),
      },
    })),
  };
}

export function graph(...nodes: Record<string, unknown>[]): Record<string, unknown> {
  return { "@context": "https://schema.org", "@graph": nodes };
}
