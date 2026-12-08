/**
 * The one place that names the site. Every absolute URL (canonicals, sitemap,
 * Open Graph, JSON-LD, feeds) is built from `url`. Do not derive it from
 * VERCEL_URL or request headers.
 *
 * Monetization values are public (they appear in page source), so they live
 * here. Each stream is off while its value is an empty string.
 */
export const siteConfig = {
  name: "LawyerCR",
  domain: "lawyercr.com",
  url: "https://lawyercr.com",
  language: "en",
  locale: "en_US",
  tagline: "Find a lawyer in Costa Rica. Check them before you hire.",
  description:
    "An independent directory of law firms in Costa Rica for foreigners, with a guide to checking a lawyer’s license and a calculator for notary fees and closing costs.",
  /** Mailbox for corrections, removals and advertising. Create it or change it. */
  contactEmail: "hello@lawyercr.com",
  /** Leave empty to describe the site as an independent publication. */
  publisherName: "",
  nav: [
    { href: "/lawyers", label: "Find a lawyer" },
    { href: "/verify-a-lawyer", label: "Verify a lawyer" },
    { href: "/notary-fee-calculator", label: "Fee calculator" },
    { href: "/guides", label: "Guides" },
    // "AI" is in the label on purpose: on this site "agents" alone reads as real-estate agents.
    { href: "/agents", label: "Try with AI" },
  ],
  monetization: {
    /** Google AdSense publisher ID, e.g. "ca-pub-1234567890123456". Empty = no ads, no ads.txt. */
    adsenseClient: "",
    /**
     * Ad unit IDs from the AdSense dashboard, one per position. A position with
     * an empty ID shows nothing even when adsenseClient is set.
     */
    adsenseSlots: {
      "guide-mid": "",
      "guide-end": "",
      "directory-end": "",
      "calculator-end": "",
    },
    /** Your full Wise partner tracking link from Partnerize. Empty = plain wise.com link. */
    wiseAffiliateUrl: "",
    /** Your SafetyWing Ambassador reference ID. Empty = plain safetywing.com link. */
    safetywingReferenceId: "",
  },
  crawlers: {
    /** false adds Disallow rules for AI training crawlers; search and user-fetch crawlers stay allowed. */
    allowAiTraining: true,
  },
  /** Other sites from the same publisher, shown in the footer when not empty. */
  networkSites: [] as { name: string; url: string }[],
} as const;

export type SiteConfig = typeof siteConfig;

/** Absolute URL for a path on this site. */
export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? siteConfig.url : `${siteConfig.url}${clean}`;
}
