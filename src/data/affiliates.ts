/**
 * Every outbound commercial link on the site, in one place. Pages refer to an
 * entry by id through <AffiliateLink id="...">, which is the only component
 * that renders a commercial link.
 *
 * `url` is the plain address, checked to exist on `verified`. The tracking
 * version is built in AffiliateLink from the matching value in site.config.ts,
 * so a link works before any program has approved the site.
 */
export const affiliates = {
  wise: {
    name: "Wise",
    merchant: "Wise",
    program: "wise",
    url: "https://wise.com/us/send-money/send-money-to-costa-rica",
    verified: "2026-12-07",
  },
  "safetywing-nomad-insurance": {
    name: "SafetyWing Nomad Insurance",
    merchant: "SafetyWing",
    program: "safetywing",
    url: "https://safetywing.com/nomad-insurance",
    verified: "2026-12-07",
  },
} as const;

export type AffiliateId = keyof typeof affiliates;
