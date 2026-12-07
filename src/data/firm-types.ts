import type { PracticeAreaId, RegionId } from "./taxonomy";

/**
 * One listed law firm or law office. Every field was read on the firm’s own
 * website on `lastVerified`; nothing here is an opinion about the firm.
 */
export type Firm = {
  /** Lowercase, hyphenated, unique. Used as the anchor on list pages. */
  id: string;
  /** The name as the firm writes it. */
  name: string;
  /** The firm’s home page, https. */
  website: string;
  /** Offices in Costa Rica, as stated on the firm’s site. */
  offices: { city: string; region: RegionId }[];
  /** Only the practice areas the firm’s site lists. */
  practiceAreas: PracticeAreaId[];
  /** Languages the firm’s website is published in (ISO 639-1). */
  siteLanguages: string[];
  /** Languages the firm says it works in, when it says (ISO 639-1). */
  statedLanguages: string[];
  /** Year the firm says it was founded, when it says. */
  founded?: number;
  /** Other countries where the firm says it has offices. */
  otherCountries?: string[];
  /** Independent listings confirmed by loading the page. No rank or score is recorded. */
  listedIn?: { label: string; url: string }[];
  /** One neutral sentence in our own words. No praise. */
  summary: string;
  /** The pages on the firm’s site where the facts above were read. */
  sources: string[];
  /** ISO date the entry was last checked against the sources. */
  lastVerified: string;
  /**
   * Present only while a firm pays for a featured listing. The firm is then
   * shown first in the lists it matches, labelled "Sponsored", and its website
   * link carries rel="sponsored nofollow". `paidThrough` is a note for the
   * maintainer; code does not enforce it. Remove the block when it lapses.
   */
  sponsored?: { since: string; paidThrough: string };
};
