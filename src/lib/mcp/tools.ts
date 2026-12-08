/**
 * What an AI agent can ask this site for, as plain functions over the same data
 * the pages render. No protocol here: `protocol.ts` wraps these as MCP tools and
 * `src/app/mcp/route.ts` serves them.
 *
 * The pages follow these rules and the answers here must follow them too:
 * - Every match is returned, A to Z by name. A first page of ten from an
 *   alphabetical list would become a ranking in an agent's answer.
 * - A sponsor gets no better place here, only a `sponsored` flag: the server
 *   cannot make sure a label reaches the reader. The dates of a sponsorship
 *   never leave the site.
 * - Only the fields written out below are sent. A field added to `Firm` later
 *   stays out until it is added here on purpose.
 * - Nothing is worked out that the site does not work out. The fee tool is the
 *   calculator's own functions, and a dollar value needs the caller's rate.
 *
 * Relative imports only, so tests load this file without the bundler.
 */
import { guideCategories, guides } from "../../content/guides/registry";
import type { Firm } from "../../data/firm-types";
import { firms } from "../../data/firms";
import { officialLists, officialListsCheckedOn, type OfficialList } from "../../data/official-lists";
import { sources } from "../../data/sources";
import {
  languageNames,
  practiceAreaById,
  practiceAreas,
  regionById,
  regions,
  type PracticeAreaId,
  type RegionId,
} from "../../data/taxonomy";
import { absoluteUrl, siteConfig } from "../../site.config";
import {
  MAX_NAME_QUERY,
  firmLanguages,
  firmRegions,
  isSponsored,
  languagesInUse,
  matchesFilter,
  nameQuery,
  officeCities,
  paramsFromFilter,
  searchWords,
  sortByName,
  type DirectoryFilter,
} from "../directory";
import { latestDate } from "../format";
import {
  ACT_KINDS,
  MAX_VALUE,
  MESSAGES,
  NOTARY_TARIFF,
  notaryFee,
  paramsFromInput,
  parseAmount,
  type ActKind,
} from "../notary-fee";
import { TRANSFER_CHARGES, transferCharges } from "../transfer-costs";

export type ToolDefinition = {
  name: string;
  /** A few words a client shows next to the tool. */
  title: string;
  /** Written for the model: when to use it and what comes back. */
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, Record<string, unknown>>;
    required?: string[];
    additionalProperties: false;
  };
};

/** A refusal is text the model can act on: what was wrong and what to send instead. */
export type ToolOutcome =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; message: string };

/** The most firms `get_firms` returns in one call. */
export const MAX_FIRM_IDS = 15;

export const NO_OFFICE_NOTE = "No office address on the firm's website.";
export const ORDER_NOTE =
  "A to Z by firm name. The order is not a ranking, and a listing is not a recommendation.";

class InputError extends Error {}

type Args = Record<string, unknown>;
type Choice = { id: string; label: string; also?: readonly string[] };

/** Lower case, no accents, no punctuation: "Real estate" and "real-estate" read the same. */
const fold = (text: string) => searchWords(text).join(" ");
const slug = (text: string) => searchWords(text).join("-");
const round2 = (n: number) => Math.round(n * 100) / 100;
const clip = (text: string) => (text.length > 40 ? `${text.slice(0, 40)}…` : text);

/** Absent, null and "" all mean "not given": some clients send an empty string for a field left blank. */
function given(value: unknown): boolean {
  return value !== undefined && value !== null && !(typeof value === "string" && value.trim() === "");
}

function readArgs(raw: unknown, allowed: readonly string[]): Args {
  if (raw === undefined || raw === null) return {};
  if (typeof raw !== "object" || Array.isArray(raw)) {
    throw new InputError("The arguments must be an object.");
  }
  const args = raw as Args;
  const extra = Object.keys(args).filter((key) => !allowed.includes(key));
  if (extra.length > 0) {
    const takes = allowed.length > 0 ? `It takes: ${allowed.join(", ")}.` : "It takes no arguments.";
    throw new InputError(`This tool has no argument named ${extra.map(clip).join(", ")}. ${takes}`);
  }
  return args;
}

/** One of a fixed list, given as its id or as the name people use for it. */
function choose(args: Args, key: string, choices: readonly Choice[]): string | undefined {
  const value = args[key];
  if (!given(value)) return undefined;
  const wanted = typeof value === "string" ? fold(value) : "";
  const found =
    wanted === ""
      ? undefined
      : choices.find((choice) =>
          [choice.id, choice.label, ...(choice.also ?? [])].some((name) => fold(name) === wanted),
        );
  if (!found) {
    const options = choices.map((choice) => `${choice.id} (${choice.label})`).join(", ");
    const shown = typeof value === "string" ? `"${clip(value)}"` : "That value";
    throw new InputError(`${shown} is not a value ${key} accepts. Use one of: ${options}.`);
  }
  return found.id;
}

/** A positive number, as a number or as text a person would type ("300,000"). */
function amount(args: Args, key: string): number | undefined {
  const value = args[key];
  if (!given(value)) return undefined;
  const parsed = typeof value === "number" ? value : typeof value === "string" ? parseAmount(value) : null;
  if (parsed === null || !Number.isFinite(parsed) || parsed <= 0) {
    throw new InputError(`${key} must be a number greater than zero.`);
  }
  return parsed;
}

const describeChoices = (choices: readonly Choice[]) =>
  choices.map((choice) => `${choice.id} (${choice.label})`).join(", ");

/** The embassy lists that publish names, each with the id the filter takes. */
const publishedLists = officialLists
  .filter((entry) => entry.status === "list" || entry.status === "tool")
  .map((entry) => ({ id: slug(entry.country), entry }));

const STATUS_WORDS: Record<OfficialList["status"], string> = {
  list: "published list",
  tool: "search tool",
  "on-request": "names given on request",
  none: "no list found",
};

/** Ids of the embassy lists a firm's "Also listed in" line names. */
export function embassyListIds(firm: Firm): string[] {
  return (firm.listedIn ?? []).flatMap((listing) => {
    const list = publishedLists.find(({ entry }) => entry.links.some((link) => link.url === listing.url));
    return list ? [list.id] : [];
  });
}

/**
 * The firm's entry on the site. A name search shows it wherever it sits in the
 * list, which an anchor does not do before the list has been drawn.
 */
function listingUrl(firm: Firm): string {
  const query = paramsFromFilter({ q: firm.name });
  return absoluteUrl(query ? `/lawyers?${query}` : "/lawyers");
}

const matterNames = (firm: Firm) => firm.practiceAreas.map((id) => practiceAreaById.get(id)?.short ?? id);
const languageList = (codes: readonly string[]) => codes.map((code) => languageNames[code] ?? code);

/** One line of a search result. Enough to choose from; `get_firms` has the rest. */
function compact(firm: Firm): Record<string, unknown> {
  return {
    id: firm.id,
    name: firm.name,
    offices: officeCities(firm),
    ...(firm.offices.length === 0 ? { office_note: NO_OFFICE_NOTE } : {}),
    works_on: matterNames(firm),
    languages: languageList(firmLanguages(firm)),
    embassy_lists: embassyListIds(firm),
    website: firm.website,
    ...(isSponsored(firm) ? { sponsored: true } : {}),
  };
}

/** Everything the site shows for a firm, under the same names the listing uses. */
function full(firm: Firm): Record<string, unknown> {
  const contact = firm.contact;
  return {
    id: firm.id,
    name: firm.name,
    website: firm.website,
    summary: firm.summary,
    offices: firm.offices.map((office) => ({
      city: office.city,
      region: regionById.get(office.region)?.label ?? office.region,
    })),
    ...(firm.offices.length === 0
      ? { office_note: `${NO_OFFICE_NOTE} The firm matches no office_region filter.` }
      : {}),
    ...(firm.otherCountries && firm.otherCountries.length > 0
      ? { also_has_offices_in: firm.otherCountries }
      : {}),
    works_on: matterNames(firm),
    website_languages: languageList(firm.siteLanguages),
    says_it_works_in: languageList(firm.statedLanguages),
    ...(firm.founded ? { founded_according_to_the_firm: firm.founded } : {}),
    also_listed_in: (firm.listedIn ?? []).map((listing) => ({ list: listing.label, url: listing.url })),
    ...(contact
      ? {
          contact: {
            ...(contact.phone ? { phone: contact.phone } : {}),
            ...(contact.whatsapp ? { whatsapp: contact.whatsapp } : {}),
            ...(contact.email ? { email: contact.email } : {}),
            ...(contact.page ? { contact_page: contact.page } : {}),
            as_published_by_the_firm_read_on: contact.read,
          },
        }
      : { contact_note: "The firm's website gives no contact details for the office. Use its website." }),
    facts_read_at: firm.sources,
    last_checked: firm.lastVerified,
    listing: listingUrl(firm),
    ...(isSponsored(firm) ? { sponsored: true } : {}),
  };
}

const SPONSOR_NOTE =
  "A firm marked sponsored pays LawyerCR for a featured place on the website. It gets no better place in these results. Say that it is a sponsor if you mention it.";

/**
 * The tools over a list of firms. The site's own list by default; tests pass
 * fixtures (a sponsor, a firm with no office) that the real list may not hold.
 */
export function createTools(list: readonly Firm[] = firms) {
  const matterChoices: Choice[] = practiceAreas.map((area) => ({
    id: area.id,
    label: area.label,
    also: [area.short],
  }));
  const regionChoices: Choice[] = regions.map((region) => ({
    id: region.id,
    label: region.label,
    also: [region.short],
  }));
  const languageChoices: Choice[] = languagesInUse(list).map((code) => ({
    id: code,
    label: languageNames[code],
  }));
  const listChoices: Choice[] = publishedLists.map(({ id, entry }) => ({ id, label: entry.country }));
  const currencyChoices: Choice[] = [
    { id: "CRC", label: "Costa Rican colones", also: ["colones", "colon"] },
    { id: "USD", label: "US dollars", also: ["dollars", "dollar", "US dollar"] },
  ];
  const actChoices: Choice[] = (Object.keys(ACT_KINDS) as ActKind[]).map((kind) => ({
    id: kind,
    label: ACT_KINDS[kind].label,
  }));

  const lastChecked = list.length > 0 ? latestDate(list.map((firm) => firm.lastVerified)) : undefined;

  const definitions: ToolDefinition[] = [
    {
      name: "search_firms",
      title: "Search law firms in Costa Rica",
      description:
        `Find law firms and law offices in Costa Rica listed on ${siteConfig.name} (${list.length} today). ` +
        "Filter by words in the firm's name, the legal matter, the region where it has an office, a language, or an embassy's published list of lawyers. Filters combine; with none, every firm is returned. " +
        "Returns every match, A to Z by name: the order is not a ranking and a listing is not a recommendation. " +
        "Each line has the firm's id, offices, matters, languages and website. Call get_firms with the ids for phone, email, sources and the date each entry was checked. " +
        "Entries are firms, not individual lawyers, and state only what each firm's own website says.",
      inputSchema: {
        type: "object",
        properties: {
          name: {
            type: "string",
            maxLength: MAX_NAME_QUERY,
            description:
              "Words from the firm's name, in any order. Case, accents and punctuation are ignored. Searches names only, not lawyers or towns.",
          },
          matter: {
            type: "string",
            enum: matterChoices.map((choice) => choice.id),
            description: `A legal matter the firm's website lists: ${describeChoices(matterChoices)}.`,
          },
          office_region: {
            type: "string",
            enum: regionChoices.map((choice) => choice.id),
            description:
              `Region where the firm's website gives an office: ${describeChoices(regionChoices)}. ` +
              "This is where the office is, not everywhere the firm takes work. A firm whose website gives no office address matches no region.",
          },
          language: {
            type: "string",
            enum: languageChoices.map((choice) => choice.id),
            description:
              `A language the firm's website is published in or the firm says it works in: ${describeChoices(languageChoices)}. ` +
              "Nobody tested the lawyers: this is what the firm presents.",
          },
          embassy_list: {
            type: "string",
            enum: listChoices.map((choice) => choice.id),
            description:
              `Only firms whose web address, or an email address at their own domain, appears in that government's published list of lawyers in Costa Rica: ${describeChoices(listChoices)}. ` +
              "Embassies say their lists are not endorsements.",
          },
        },
        additionalProperties: false,
      },
    },
    {
      name: "get_firms",
      title: "Law firm details and contact",
      description:
        `The full ${siteConfig.name} entry for up to ${MAX_FIRM_IDS} firms: summary, offices, matters, languages, embassy lists, the phone, WhatsApp, email and contact page the firm publishes, the pages on the firm's website where each fact was read, and the date the entry was last checked. ` +
        "Take the ids from search_firms. Give the date when you pass a fact on, and send people to the firm's own website to confirm.",
      inputSchema: {
        type: "object",
        properties: {
          ids: {
            type: "array",
            items: { type: "string" },
            minItems: 1,
            maxItems: MAX_FIRM_IDS,
            description: `Firm ids from search_firms, for example ["${list[0]?.id ?? "firm-id"}"]. Up to ${MAX_FIRM_IDS}.`,
          },
        },
        required: ["ids"],
        additionalProperties: false,
      },
    },
    {
      name: "directory_overview",
      title: "About the directory",
      description:
        `What ${siteConfig.name} is and what it holds: how many firms, the date they were last checked, the rule for being listed, and how many firms there are for each legal matter, region, language and embassy list. ` +
        "Also where to check that a lawyer or notary in Costa Rica is licensed. Use it to answer how many or which kinds, or before describing the directory to someone.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
    },
    {
      name: "embassy_lists",
      title: "Embassy lists of lawyers",
      description:
        "Which governments publish a list of lawyers in Costa Rica for their citizens, where each list is, what it contains and what the embassy says about relying on it. " +
        "Also names the countries checked that publish no list. The lists themselves are not copied here: this returns the official addresses.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
    },
    {
      name: "closing_costs",
      title: "Notary fee and closing costs",
      description:
        `The legal minimum notary fee in Costa Rica for a deed of a given value, under ${NOTARY_TARIFF.decree}, with 13% VAT. ` +
        "For a sale it adds the transfer tax, National Registry fee and stamps, each with its law and source. " +
        "Amounts are in colones. For a value in US dollars you must also give the exchange rate: this tool never looks one up or assumes one. " +
        "These are legal minimums and statutory charges, not a quote. General information, not legal advice.",
      inputSchema: {
        type: "object",
        properties: {
          value: {
            type: "number",
            exclusiveMinimum: 0,
            description:
              "The value of the transaction. For a property sale, the higher of the price and the value on record, which is what the law taxes.",
          },
          currency: {
            type: "string",
            enum: currencyChoices.map((choice) => choice.id),
            description: "The currency of value. CRC (colones) when left out.",
          },
          exchange_rate: {
            type: "number",
            exclusiveMinimum: 0,
            description:
              "Colones per US dollar. Required when currency is USD. The Central Bank of Costa Rica publishes the day's rate. With a value in colones it is only used to show dollar equivalents.",
          },
          act: {
            type: "string",
            enum: actChoices.map((choice) => choice.id),
            description:
              `The kind of act: ${(Object.keys(ACT_KINDS) as ActKind[])
                .map((kind) => `${kind}: ${ACT_KINDS[kind].examples}`)
                .join(" ")} general when left out.`,
          },
        },
        required: ["value"],
        additionalProperties: false,
      },
    },
    {
      name: "list_guides",
      title: "Guides to hiring a lawyer",
      description:
        `The guides on ${siteConfig.name} about hiring and checking a lawyer or notary in Costa Rica (buying property, residency, companies, fees, powers of attorney, apostilles, complaints). ` +
        "Each comes with its short answer, the date its facts were checked and its address. The full text, with links to the statutes it cites, is on the page.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
    },
  ];

  function searchFirms(raw: unknown): Record<string, unknown> {
    const args = readArgs(raw, ["name", "matter", "office_region", "language", "embassy_list"]);
    const filter: DirectoryFilter = {};
    const applied: Record<string, string> = {};

    if (given(args.name)) {
      const q = typeof args.name === "string" ? nameQuery(args.name) : undefined;
      if (!q) throw new InputError("name must be text with at least one letter or digit to search for.");
      filter.q = q;
      applied.name = q;
    }
    const matter = choose(args, "matter", matterChoices) as PracticeAreaId | undefined;
    if (matter) {
      filter.matter = matter;
      applied.matter = practiceAreaById.get(matter)!.label;
    }
    const region = choose(args, "office_region", regionChoices) as RegionId | undefined;
    if (region) {
      filter.region = region;
      applied.office_region = regionById.get(region)!.label;
    }
    const language = choose(args, "language", languageChoices);
    if (language) {
      filter.lang = language;
      applied.language = languageNames[language];
    }
    const embassy = choose(args, "embassy_list", listChoices);
    if (embassy) applied.embassy_list = listChoices.find((choice) => choice.id === embassy)!.label;

    const matching = (wanted: DirectoryFilter, onList: string | undefined) =>
      list.filter(
        (firm) => matchesFilter(firm, wanted) && (!onList || embassyListIds(firm).includes(onList)),
      );
    const matches = sortByName(matching(filter, embassy));

    const result: Record<string, unknown> = {
      matched: matches.length,
      firms_in_directory: list.length,
      order: ORDER_NOTE,
      filters: applied,
      firms: matches.map(compact),
    };

    if (matches.length === 0) {
      // Which single filter, taken away, would have found something.
      const wider: { without: string; matched: number }[] = [];
      const drop: [string, () => number][] = [
        ["name", () => matching({ ...filter, q: undefined }, embassy).length],
        ["matter", () => matching({ ...filter, matter: undefined }, embassy).length],
        ["office_region", () => matching({ ...filter, region: undefined }, embassy).length],
        ["language", () => matching({ ...filter, lang: undefined }, embassy).length],
        ["embassy_list", () => matching(filter, undefined).length],
      ];
      // With one filter there is nothing to take away but the whole question.
      const several = Object.keys(applied).length > 1;
      for (const [key, count] of drop) {
        if (!several || !(key in applied)) continue;
        const found = count();
        if (found > 0) wider.push({ without: key, matched: found });
      }
      result.nothing_matched =
        wider.length > 0
          ? "No listed firm matches all of these. Taking one filter away finds firms:"
          : "No listed firm matches. The directory holds only firms whose own website was read; a firm missing here may still exist.";
      if (wider.length > 0) result.wider = wider;
    } else {
      result.next = "Call get_firms with ids for contact details, sources and the date each entry was checked.";
    }
    if (!embassy) {
      const query = paramsFromFilter(filter);
      result.same_search_on_the_site = absoluteUrl(query ? `/lawyers?${query}` : "/lawyers");
    }
    if (matches.some(isSponsored)) result.sponsored_note = SPONSOR_NOTE;
    return result;
  }

  function getFirms(raw: unknown): Record<string, unknown> {
    const args = readArgs(raw, ["ids"]);
    const value = typeof args.ids === "string" ? [args.ids] : args.ids;
    if (!Array.isArray(value) || value.length === 0 || value.some((id) => typeof id !== "string")) {
      throw new InputError('ids must be a list of firm ids from search_firms, for example ["some-firm-id"].');
    }
    const asked = [...new Set((value as string[]).map((id) => id.trim()).filter(Boolean))];
    if (asked.length === 0) throw new InputError("ids is empty. Take the ids from search_firms.");
    if (asked.length > MAX_FIRM_IDS) {
      throw new InputError(`ids has ${asked.length} entries and this tool returns up to ${MAX_FIRM_IDS} at a time. Ask in more than one call.`);
    }
    const found: Firm[] = [];
    const missing: string[] = [];
    for (const id of asked) {
      const wanted = fold(id);
      // An id, or the firm's name written out in full.
      const firm =
        list.find((entry) => entry.id === id.toLowerCase()) ??
        (wanted ? list.find((entry) => fold(entry.name) === wanted) : undefined);
      if (firm && !found.includes(firm)) found.push(firm);
      else if (!firm) missing.push(clip(id));
    }
    if (found.length === 0) {
      throw new InputError(
        `No listed firm has the id ${missing.map((id) => `"${id}"`).join(", ")}. Call search_firms with words from the firm's name to get its id.`,
      );
    }
    return {
      firms: found.map(full),
      ...(missing.length > 0
        ? { not_found: missing, not_found_note: "Call search_firms with words from the name to get the id." }
        : {}),
      note: "Each fact was read on the firm's own website on the date given. A listing is not a recommendation.",
      ...(found.some(isSponsored) ? { sponsored_note: SPONSOR_NOTE } : {}),
    };
  }

  function directoryOverview(raw: unknown): Record<string, unknown> {
    readArgs(raw, []);
    const count = (test: (firm: Firm) => boolean) => list.filter(test).length;
    return {
      site: siteConfig.name,
      address: siteConfig.url,
      what_it_is: siteConfig.description,
      firms_listed: list.length,
      ...(lastChecked ? { last_checked: lastChecked } : {}),
      how_listings_work: [
        "A firm is listed free of charge when its own website shows it practices in Costa Rica and states the legal work it does.",
        "An entry records only what the firm's own website states, with the pages it was read on and the date.",
        "Entries are firms, not individual lawyers.",
        `There are no ratings, rankings or reviews. A listing is not a recommendation, and ${siteConfig.name} is not a law firm.`,
        "Lists are in alphabetical order.",
      ],
      matters: practiceAreas.map((area) => ({
        id: area.id,
        name: area.label,
        firms: count((firm) => firm.practiceAreas.includes(area.id)),
      })),
      office_regions: regions.map((region) => ({
        id: region.id,
        name: region.label,
        places: region.places,
        firms: count((firm) => firmRegions(firm).includes(region.id)),
      })),
      firms_whose_website_gives_no_office_address: count((firm) => firm.offices.length === 0),
      languages: languageChoices.map((choice) => ({
        id: choice.id,
        name: choice.label,
        firms: count((firm) => firmLanguages(firm).includes(choice.id)),
      })),
      embassy_lists: publishedLists.map(({ id, entry }) => ({
        id,
        country: entry.country,
        firms: count((firm) => embassyListIds(firm).includes(id)),
      })),
      check_a_license: {
        how_to: absoluteUrl("/verify-a-lawyer"),
        bar_association_member_lookup: sources.barLookup,
        notary_register: sources.dnnLookup,
        note: "Both lookups are official and in Spanish. Check a lawyer before you hire.",
      },
      how_the_directory_is_made: absoluteUrl("/how-we-work"),
      corrections_and_removals: siteConfig.contactEmail,
    };
  }

  function embassyLists(raw: unknown): Record<string, unknown> {
    readArgs(raw, []);
    return {
      checked_on: officialListsCheckedOn,
      note: "None of these lists is a recommendation, and the embassies say so. The lists are short and official, which makes them a second source for a name.",
      lists: officialLists.map((entry) => {
        const published = publishedLists.find((item) => item.entry === entry);
        return {
          country: entry.country,
          publisher: entry.publisher,
          status: STATUS_WORDS[entry.status],
          what: entry.what,
          ...(entry.caveat ? { what_the_publisher_says: entry.caveat } : {}),
          links: entry.links,
          ...(published
            ? {
                embassy_list_filter: published.id,
                firms_in_this_directory_on_it: list.filter((firm) =>
                  embassyListIds(firm).includes(published.id),
                ).length,
              }
            : {}),
        };
      }),
      how_a_firm_gets_the_label:
        "A firm in this directory carries a list's name when the list prints the firm's web address or an email address at the firm's own domain.",
      page: absoluteUrl("/official-lists"),
    };
  }

  function closingCosts(raw: unknown): Record<string, unknown> {
    const args = readArgs(raw, ["value", "currency", "exchange_rate", "act"]);
    const value = amount(args, "value");
    if (value === undefined) {
      throw new InputError("value is required: the value of the transaction, as a number greater than zero.");
    }
    const currency = choose(args, "currency", currencyChoices) ?? "CRC";
    const act = (choose(args, "act", actChoices) ?? "general") as ActKind;
    const rate = amount(args, "exchange_rate") ?? null;
    if (currency === "USD" && rate === null) {
      throw new InputError(
        "exchange_rate is required when currency is USD: colones per US dollar, as a number. The Central Bank of Costa Rica publishes the day's rate. This tool does not look one up and never assumes one, so ask the person or look it up, then call again.",
      );
    }
    const colones = currency === "USD" ? value * (rate as number) : value;
    if (colones > MAX_VALUE) throw new InputError(MESSAGES.tooLarge);

    const fee = notaryFee(colones, act);
    const kind = ACT_KINDS[act];
    const charges = act === "general" ? transferCharges(colones) : null;
    const everything = charges ? round2(charges.total + fee.total) : null;
    const usd = (crc: number) => round2(crc / (rate as number));
    const query = paramsFromInput({
      value: String(value),
      currency: currency as "CRC" | "USD",
      rate: currency === "USD" ? String(rate) : "",
      act,
      vat: true,
    });

    return {
      value: {
        colones: round2(colones),
        ...(rate !== null
          ? { us_dollars: usd(colones), exchange_rate_colones_per_dollar: rate, exchange_rate_from: "the caller" }
          : {}),
      },
      act: { kind: act, what: kind.label, law: `${NOTARY_TARIFF.decree}, ${kind.article}` },
      notary_fee: {
        what: "The minimum a notary must charge for this act under the national fee schedule. Amounts in colones.",
        brackets: fee.rows.map((row) => ({
          from: row.from,
          to: row.to,
          rate: row.rate,
          portion_of_the_value: row.portion,
          fee: row.fee,
        })),
        fee_on_the_scale: fee.scaleFee,
        ...(kind.factor !== 1 ? { share_of_the_scale_charged: kind.factor, fee_for_this_act: fee.adjustedFee } : {}),
        floor: NOTARY_TARIFF.minimumFee,
        floor_applied: fee.minimumApplied,
        minimum_fee_before_vat: fee.fee,
        vat_rate: NOTARY_TARIFF.vatRate,
        vat: fee.vat,
        minimum_fee_with_vat: fee.total,
      },
      ...(charges
        ? {
            property_transfer: {
              what: "If the deed transfers real estate, a sale also pays these taxes, registry fee and stamps, worked out on the same value. By law they are owed in equal parts by buyer and seller unless the contract says otherwise. Amounts in colones.",
              charges: charges.rows.map((row) => ({
                charge: row.label,
                how_it_is_set: row.basis,
                law: row.law,
                source: row.url,
                amount: row.amount,
              })),
              taxes_registry_fee_and_stamps: charges.total,
              with_the_notary_fee_and_vat: everything,
              share_of_the_value: Number(((everything as number) / colones).toFixed(4)),
            },
          }
        : {
            property_transfer_note:
              "Transfer tax, registry fee and stamps are worked out only for the general tariff (a sale). Call again with act general to see them.",
          }),
      ...(rate !== null
        ? {
            in_us_dollars_at_the_rate_given: {
              minimum_notary_fee_with_vat: usd(fee.total),
              ...(charges
                ? {
                    taxes_registry_fee_and_stamps: usd(charges.total),
                    with_the_notary_fee_and_vat: usd(everything as number),
                  }
                : {}),
            },
          }
        : {}),
      notes: [
        "These are legal minimums and statutory charges, not a quote. A notary may bill more for work beyond the deed.",
        ...(charges
          ? [
              "The law charges the transfer on the higher of the price and the value on record, so the value should be the higher one.",
              "Not included: any discount the Registry applies, charges for a mortgage, and anything the notary bills separately, such as due diligence, certificates or a company.",
            ]
          : []),
        "General information, not legal advice. Laws and fees change.",
      ],
      sources: [
        { what: `${NOTARY_TARIFF.decree}, ${NOTARY_TARIFF.decreeTitle}`, url: NOTARY_TARIFF.sourceUrl },
        { what: "The consolidated text in force, on SINALEVI, the State's legal database", url: NOTARY_TARIFF.consolidatedUrl },
      ],
      figures_checked_on: {
        notary_fee_schedule: NOTARY_TARIFF.checkedOn,
        ...(charges ? { transfer_charges: TRANSFER_CHARGES.checkedOn } : {}),
      },
      calculator: absoluteUrl(query ? `/notary-fee-calculator?${query}` : "/notary-fee-calculator"),
    };
  }

  function listGuides(raw: unknown): Record<string, unknown> {
    readArgs(raw, []);
    const topic = new Map(guideCategories.map((category) => [category.id, category.label]));
    return {
      guides: guides.map((guide) => ({
        title: guide.title,
        topic: topic.get(guide.category) ?? guide.category,
        short_answer: guide.answer,
        facts_checked_on: guide.updated,
        address: absoluteUrl(`/guides/${guide.slug}`),
      })),
      note: "General information, not legal advice. Each guide links every legal fact to its statute or official page.",
    };
  }

  const handlers: Record<string, (raw: unknown) => Record<string, unknown>> = {
    search_firms: searchFirms,
    get_firms: getFirms,
    directory_overview: directoryOverview,
    embassy_lists: embassyLists,
    closing_costs: closingCosts,
    list_guides: listGuides,
  };

  return {
    definitions,
    /** Undefined when no tool has that name. A refusal comes back as `ok: false`, never as a throw. */
    call(name: string, args: unknown): ToolOutcome | undefined {
      if (!Object.hasOwn(handlers, name)) return undefined;
      try {
        return { ok: true, data: handlers[name](args) };
      } catch (error) {
        if (error instanceof InputError) return { ok: false, message: error.message };
        throw error;
      }
    },
  };
}

export type Tools = ReturnType<typeof createTools>;
