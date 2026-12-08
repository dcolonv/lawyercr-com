/**
 * Directory logic: filtering, ordering and which list pages exist.
 * Pure functions over the firm data. Relative imports only, so tests and
 * tooling can load this file without the bundler’s "@/" alias.
 */
import type { Firm } from "../data/firm-types";
import {
  isPracticeAreaId,
  isRegionId,
  languageNames,
  practiceAreas,
  regions,
  type PracticeAreaId,
  type RegionId,
} from "../data/taxonomy";

export type DirectoryFilter = {
  /** Words typed to find a firm by its name, as typed (see `nameQuery`). */
  q?: string;
  matter?: PracticeAreaId;
  region?: RegionId;
  /** ISO 639-1 code. */
  lang?: string;
};

/** A practice area or region gets its own page once this many firms match it. */
export const MIN_FIRMS_FOR_LIST_PAGE = 3;

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

/** Every language a firm publishes its site in or says it works in. */
export function firmLanguages(firm: Firm): string[] {
  return [...new Set([...firm.statedLanguages, ...firm.siteLanguages])];
}

export function firmRegions(firm: Firm): RegionId[] {
  return [...new Set(firm.offices.map((office) => office.region))];
}

/** The longest name search kept from the field or the address. Firm names are far shorter. */
export const MAX_NAME_QUERY = 60;

/**
 * The words in a name or in what someone typed: lower case, accents removed,
 * and anything that is not a letter or a digit treated as a space.
 * "Meléndez & Bonilla" gives ["melendez", "bonilla"].
 */
export function searchWords(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/\p{M}+/gu, "")
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/**
 * What was typed, tidied for the address: trimmed, single spaces, capped.
 * Undefined when there is nothing in it to search for ("&", spaces).
 */
export function nameQuery(text: string | undefined): string | undefined {
  if (!text) return undefined;
  const tidy = text.replace(/\s+/g, " ").trim().slice(0, MAX_NAME_QUERY).trim();
  return searchWords(tidy).length > 0 ? tidy : undefined;
}

/**
 * Whether a firm's name answers what was typed. Every typed word has to be
 * inside a word of the name, in any order ("odio zurcher"). People also type
 * names run together or split differently from how the firm writes them, so
 * the typed words joined up may match the name joined up instead: "reb" finds
 * "RE&B Abogados" and "kelsolegal" finds "Kelso.Legal".
 */
export function matchesName(name: string, typed: string): boolean {
  const wanted = searchWords(typed);
  if (wanted.length === 0) return true;
  const words = searchWords(name);
  const spaced = words.join(" ");
  return wanted.every((word) => spaced.includes(word)) || words.join("").includes(wanted.join(""));
}

export function matchesFilter(firm: Firm, filter: DirectoryFilter): boolean {
  if (filter.q && !matchesName(firm.name, filter.q)) return false;
  if (filter.matter && !firm.practiceAreas.includes(filter.matter)) return false;
  if (filter.region && !firm.offices.some((office) => office.region === filter.region)) return false;
  if (filter.lang && !firmLanguages(firm).includes(filter.lang)) return false;
  return true;
}

export function isSponsored(firm: Firm): boolean {
  return firm.sponsored !== undefined;
}

/** Alphabetical by name ignoring case and accents, with no place for a sponsor. */
export function sortByName(list: readonly Firm[]): Firm[] {
  return [...list].sort((a, b) => collator.compare(a.name, b.name));
}

/** Sponsored firms first, then alphabetical by name ignoring case and accents. */
export function sortFirms(list: readonly Firm[]): Firm[] {
  return [...list].sort((a, b) => {
    const bySponsor = Number(isSponsored(b)) - Number(isSponsored(a));
    return bySponsor !== 0 ? bySponsor : collator.compare(a.name, b.name);
  });
}

export function findFirms(list: readonly Firm[], filter: DirectoryFilter): Firm[] {
  return sortFirms(list.filter((firm) => matchesFilter(firm, filter)));
}

/** Languages at least one listed firm offers, English first, then by name. */
export function languagesInUse(list: readonly Firm[]): string[] {
  const codes = new Set(list.flatMap(firmLanguages));
  return [...codes]
    .filter((code) => languageNames[code])
    .sort((a, b) => {
      if (a === "en") return -1;
      if (b === "en") return 1;
      return collator.compare(languageNames[a], languageNames[b]);
    });
}

/** Reads a filter from query-string values, dropping anything unrecognized. */
export function filterFromParams(
  params: URLSearchParams | Record<string, string | string[] | undefined>,
  list: readonly Firm[],
): DirectoryFilter {
  const get = (key: string): string | undefined => {
    if (params instanceof URLSearchParams) return params.get(key) ?? undefined;
    const value = params[key];
    return Array.isArray(value) ? value[0] : value;
  };
  const filter: DirectoryFilter = {};
  const q = nameQuery(get("q"));
  if (q) filter.q = q;
  const matter = get("matter");
  const region = get("region");
  const lang = get("lang");
  if (matter && isPracticeAreaId(matter)) filter.matter = matter;
  if (region && isRegionId(region)) filter.region = region;
  if (lang && languagesInUse(list).includes(lang)) filter.lang = lang;
  return filter;
}

export function paramsFromFilter(filter: DirectoryFilter): string {
  const params = new URLSearchParams();
  const q = nameQuery(filter.q);
  if (q) params.set("q", q);
  if (filter.matter) params.set("matter", filter.matter);
  if (filter.region) params.set("region", filter.region);
  if (filter.lang) params.set("lang", filter.lang);
  return params.toString();
}

export type ListPage =
  | { kind: "practice"; slug: PracticeAreaId; count: number }
  | { kind: "region"; slug: RegionId; count: number };

/** The practice-area and region pages that exist, in taxonomy order. */
export function listPages(list: readonly Firm[]): ListPage[] {
  const pages: ListPage[] = [];
  for (const area of practiceAreas) {
    const count = list.filter((firm) => firm.practiceAreas.includes(area.id)).length;
    if (count >= MIN_FIRMS_FOR_LIST_PAGE) pages.push({ kind: "practice", slug: area.id, count });
  }
  for (const region of regions) {
    const count = list.filter((firm) => firmRegions(firm).includes(region.id)).length;
    if (count >= MIN_FIRMS_FOR_LIST_PAGE) pages.push({ kind: "region", slug: region.id, count });
  }
  return pages;
}

/**
 * When a filter matches nothing, the useful wider ones: the typed name with
 * nothing else chosen, then the same matter anywhere, then the same region
 * for any matter. A name is never kept alongside a matter or a region here:
 * someone who typed a name is looking for that firm, wherever it works.
 */
export function widerFilters(filter: DirectoryFilter): DirectoryFilter[] {
  const options: DirectoryFilter[] = [];
  if (filter.q && (filter.matter || filter.region || filter.lang)) options.push({ q: filter.q });
  if (filter.matter && (filter.region || filter.lang)) options.push({ matter: filter.matter });
  if (filter.region && (filter.matter || filter.lang)) options.push({ region: filter.region });
  return options;
}

/** Office cities in the order given, without repeats. */
export function officeCities(firm: Firm): string[] {
  return [...new Set(firm.offices.map((office) => office.city))];
}
