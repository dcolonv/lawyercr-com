import type { ReactNode } from "react";
import { affiliates, type AffiliateId } from "@/data/affiliates";
import { siteConfig } from "@/site.config";

/** The address to send the visitor to: the tracking link when one is configured, the plain one otherwise. */
export function affiliateHref(id: AffiliateId): string {
  const entry = affiliates[id];
  const { wiseAffiliateUrl, safetywingReferenceId } = siteConfig.monetization;
  if (entry.program === "wise" && wiseAffiliateUrl) {
    // Wise issues a complete tracking link through Partnerize, so it replaces the plain URL.
    return wiseAffiliateUrl;
  }
  if (entry.program === "safetywing" && safetywingReferenceId) {
    const url = new URL(entry.url);
    url.searchParams.set("referenceID", safetywingReferenceId);
    return url.toString();
  }
  return entry.url;
}

/** The only place a commercial link is rendered. */
export function AffiliateLink({ id, children }: { id: AffiliateId; children?: ReactNode }) {
  const entry = affiliates[id];
  return (
    <a
      href={affiliateHref(id)}
      target="_blank"
      rel="sponsored nofollow noopener"
      data-affiliate={id}
    >
      {children ?? entry.name}
    </a>
  );
}

/** Shown before the first commercial link on any page that has one. */
export function Disclosure() {
  return (
    <p className="label max-w-text rounded-[3px] border border-rule bg-sheet px-4 py-3">
      Some links on this page may be affiliate links: if you buy through them we may earn a
      commission, at no extra cost to you. <a href="/disclosure">How this site earns money</a>.
    </p>
  );
}
