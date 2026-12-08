import type { PracticeAreaId, RegionId } from "./taxonomy";

/**
 * How to reach a firm, as the firm publishes it on its own contact page,
 * header or footer. Office lines only: nothing from a lawyer’s profile page,
 * and nothing taken from a directory or an embassy list. A value the firm’s
 * site states two ways (a link that disagrees with its label) is left out.
 */
export type FirmContact = {
  /** The office’s phone in Costa Rica, digits only after the plus: "+50622570006". */
  phone?: string;
  /** Set only when the site links or labels the number as WhatsApp. Same format as `phone`. */
  whatsapp?: string;
  /** The address the site gives for contacting the office, lowercase. */
  email?: string;
  /** The firm’s contact page or form, https. */
  page?: string;
  /** ISO date these were read. Reading them does not recheck the rest of the entry. */
  read: string;
};

/**
 * One listed law firm or law office. Every field was read on the firm’s own
 * website on `lastVerified` (the `contact` block carries its own date);
 * nothing here is an opinion about the firm.
 */
export type Firm = {
  /** Lowercase, hyphenated, unique. Used as the anchor on list pages. */
  id: string;
  /** The name as the firm writes it. */
  name: string;
  /** The firm’s home page, https. */
  website: string;
  /**
   * Offices in Costa Rica, as stated on the firm’s site. Empty when the site gives no
   * office address: the listing then says so and the firm matches no region. A town is
   * never taken from an embassy list or a directory.
   */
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
  /**
   * Embassy lists that print the firm’s web address, or an email address at the firm’s
   * own domain, confirmed by loading the list. No rank or score is recorded.
   */
  listedIn?: { label: string; url: string }[];
  /** One neutral sentence in our own words. No praise. */
  summary: string;
  /** The pages on the firm’s site where the facts above were read. */
  sources: string[];
  /** ISO date the entry was last checked against the sources. */
  lastVerified: string;
  /** Absent when the firm’s site could not be read or gives no office contact. */
  contact?: FirmContact;
  /**
   * Present only while a firm pays for a featured listing. The firm is then
   * shown first in the lists it matches, labelled "Sponsored", and its website
   * link carries rel="sponsored nofollow". `paidThrough` is a note for the
   * maintainer; code does not enforce it. Remove the block when it lapses.
   */
  sponsored?: { since: string; paidThrough: string };
};
