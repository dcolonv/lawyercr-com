import { describe, expect, it } from "vitest";
import { guides } from "../../content/guides/registry";
import type { Firm } from "../../data/firm-types";
import { firms } from "../../data/firms";
import { officialLists } from "../../data/official-lists";
import { practiceAreas, regions } from "../../data/taxonomy";
import { siteConfig } from "../../site.config";
import { filterFromParams, findFirms, languagesInUse, matchesFilter } from "../directory";
import { notaryFee } from "../notary-fee";
import { transferCharges } from "../transfer-costs";
import { MAX_FIRM_IDS, ORDER_NOTE, createTools, embassyListIds } from "./tools";

// The same words a listing's summary may not use (firms.test.ts).
const PRAISE =
  /\b(best|leading|top|premier|renowned|prestigious|trusted|award|awards|expert|experts|experienced|excellent|outstanding|reputable|recommended|highly|finest|elite|world-class)\b/i;

const tools = createTools();

type Row = Record<string, unknown>;
const ok = (name: string, args?: unknown, from = tools): Row => {
  const outcome = from.call(name, args);
  if (!outcome || !outcome.ok) throw new Error(`${name} refused: ${outcome ? outcome.message : "no such tool"}`);
  return outcome.data;
};
const refusal = (name: string, args?: unknown, from = tools): string => {
  const outcome = from.call(name, args);
  if (!outcome || outcome.ok) throw new Error(`${name} did not refuse`);
  return outcome.message;
};
const ids = (data: Row) => (data.firms as Row[]).map((firm) => firm.id);
const definition = (name: string) => tools.definitions.find((tool) => tool.name === name)!;

const firm = (over: Partial<Firm> & Pick<Firm, "id" | "name">): Firm => ({
  website: "https://example.com/",
  offices: [{ city: "San José", region: "central-valley" }],
  practiceAreas: ["corporate"],
  siteLanguages: ["es"],
  statedLanguages: [],
  summary: "A law firm.",
  sources: ["https://example.com/"],
  lastVerified: "2026-12-07",
  ...over,
});

describe("tool definitions", () => {
  it("names each tool once, in snake case, with a description and a closed schema", () => {
    const names = tools.definitions.map((tool) => tool.name);
    expect(new Set(names).size).toBe(names.length);
    for (const tool of tools.definitions) {
      expect(tool.name).toMatch(/^[a-z][a-z_]*[a-z]$/);
      expect(tool.title.length).toBeGreaterThan(5);
      expect(tool.description.length).toBeGreaterThan(80);
      expect(tool.inputSchema.type).toBe("object");
      expect(tool.inputSchema.additionalProperties).toBe(false);
      for (const required of tool.inputSchema.required ?? []) {
        expect(Object.keys(tool.inputSchema.properties)).toContain(required);
      }
      expect(tools.call(tool.name, tool.inputSchema.required ? undefined : {})).toBeDefined();
    }
  });

  it("uses no advertising words", () => {
    expect(JSON.stringify(tools.definitions)).not.toMatch(PRAISE);
  });

  it("takes its lists of values from the data", () => {
    const { properties } = definition("search_firms").inputSchema;
    expect(properties.matter.enum).toEqual(practiceAreas.map((area) => area.id));
    expect(properties.office_region.enum).toEqual(regions.map((region) => region.id));
    expect(properties.language.enum).toEqual(languagesInUse(firms));
    expect(properties.embassy_list.enum).toEqual(["united-states", "united-kingdom", "germany", "france", "italy"]);
  });

  it("says how many firms there are", () => {
    expect(definition("search_firms").description).toContain(`(${firms.length} today)`);
  });

  it("answers undefined for a tool that does not exist", () => {
    expect(tools.call("delete_everything", {})).toBeUndefined();
    expect(tools.call("constructor", {})).toBeUndefined();
  });
});

describe("search_firms", () => {
  it("returns every firm, A to Z, when nothing is chosen", () => {
    const data = ok("search_firms", {});
    expect(data.matched).toBe(firms.length);
    expect(data.firms_in_directory).toBe(firms.length);
    expect(data.order).toBe(ORDER_NOTE);
    expect(ids(data)).toEqual(findFirms(firms, {}).map((entry) => entry.id));
    expect(data.same_search_on_the_site).toBe(`${siteConfig.url}/lawyers`);
  });

  it("stays small enough to hand to a model whole", () => {
    // Every match is returned on purpose. If the directory outgrows this, decide how to
    // page it without turning A to Z into a ranking; do not just raise the number.
    expect(JSON.stringify(ok("search_firms", {})).length).toBeLessThan(40_000);
  });

  it("matches what the site's filters match", () => {
    for (const area of practiceAreas) {
      expect(ids(ok("search_firms", { matter: area.id }))).toEqual(
        findFirms(firms, { matter: area.id }).map((entry) => entry.id),
      );
    }
    for (const region of regions) {
      expect(ids(ok("search_firms", { office_region: region.id }))).toEqual(
        findFirms(firms, { region: region.id }).map((entry) => entry.id),
      );
    }
    for (const lang of languagesInUse(firms)) {
      expect(ids(ok("search_firms", { language: lang }))).toEqual(
        findFirms(firms, { lang }).map((entry) => entry.id),
      );
    }
    const combined = ok("search_firms", { matter: "immigration", office_region: "guanacaste", language: "en" });
    expect(ids(combined)).toEqual(
      findFirms(firms, { matter: "immigration", region: "guanacaste", lang: "en" }).map((entry) => entry.id),
    );
    expect(combined.filters).toEqual({
      matter: "Immigration and residency",
      office_region: "Guanacaste",
      language: "English",
    });
    expect(combined.same_search_on_the_site).toBe(
      `${siteConfig.url}/lawyers?matter=immigration&region=guanacaste&lang=en`,
    );
  });

  it("finds a firm by words from its name", () => {
    expect(ids(ok("search_firms", { name: "niehaus" }))).toEqual(["niehaus-abogados"]);
    expect(ids(ok("search_firms", { name: "ABOGADOS  Niehaus" }))).toEqual(["niehaus-abogados"]);
  });

  it("takes a value by its id or by the name people use, and ignores blanks", () => {
    const byId = ids(ok("search_firms", { matter: "real-estate", language: "en" }));
    expect(ids(ok("search_firms", { matter: "Real estate and property", language: "English" }))).toEqual(byId);
    expect(ids(ok("search_firms", { matter: "real estate", language: "EN", name: "", office_region: null }))).toEqual(byId);
  });

  it("filters by embassy list", () => {
    for (const [id, words] of [
      ["united-states", "U.S. Embassy list"],
      ["united-kingdom", "U.K. government list"],
      ["germany", "German Embassy list"],
      ["france", "French Embassy list"],
      ["italy", "Italian Embassy list"],
    ]) {
      const expected = firms
        .filter((entry) => entry.listedIn?.some((listing) => listing.label.startsWith(words)))
        .map((entry) => entry.id);
      expect(expected.length).toBeGreaterThan(0);
      const data = ok("search_firms", { embassy_list: id });
      expect([...ids(data)].sort()).toEqual([...expected].sort());
      // The site has no such filter, so no link to the same search is given.
      expect(data.same_search_on_the_site).toBeUndefined();
    }
  });

  it("knows the embassy list behind every label a firm carries", () => {
    for (const entry of firms) {
      expect(embassyListIds(entry)).toHaveLength(entry.listedIn?.length ?? 0);
    }
  });

  it("says what a wider search would find when nothing matches", () => {
    const none = firms.filter((entry) => matchesFilter(entry, { region: "northern", lang: "de" }));
    expect(none).toHaveLength(0);
    const data = ok("search_firms", { office_region: "northern", language: "de" });
    expect(data.matched).toBe(0);
    expect(data.firms).toEqual([]);
    expect(data.wider).toEqual([
      { without: "office_region", matched: findFirms(firms, { lang: "de" }).length },
      { without: "language", matched: findFirms(firms, { region: "northern" }).length },
    ]);
    const nobody = ok("search_firms", { name: "zzzqqq" });
    expect(nobody.matched).toBe(0);
    expect(nobody.wider).toBeUndefined();
    expect(nobody.nothing_matched).toMatch(/may still exist/);
  });

  it("refuses what it cannot use, and says what to send instead", () => {
    expect(refusal("search_firms", { matter: "maritime" })).toMatch(/real-estate \(Real estate and property\)/);
    expect(refusal("search_firms", { office_region: 7 })).toMatch(/central-valley/);
    expect(refusal("search_firms", { city: "Escazú" })).toMatch(/no argument named city.*It takes: name, matter/);
    expect(refusal("search_firms", { name: "&&&" })).toMatch(/letter or digit/);
    expect(refusal("search_firms", "lawyers")).toMatch(/must be an object/);
    expect(refusal("search_firms", ["immigration"])).toMatch(/must be an object/);
  });

  it("sends only the fields a search line is meant to have", () => {
    const allowed = ["id", "name", "offices", "office_note", "works_on", "languages", "embassy_lists", "website", "sponsored"];
    for (const line of ok("search_firms", {}).firms as Row[]) {
      for (const key of Object.keys(line)) expect(allowed).toContain(key);
    }
  });
});

describe("a firm whose site gives no office address", () => {
  it("is found, says so, and matches no region", () => {
    const line = (ok("search_firms", { name: "allan garro" }).firms as Row[])[0];
    expect(line.id).toBe("allan-garro-law");
    expect(line.offices).toEqual([]);
    expect(line.office_note).toMatch(/No office address/);
    for (const region of regions) {
      expect(ids(ok("search_firms", { office_region: region.id }))).not.toContain("allan-garro-law");
    }
    const entry = (ok("get_firms", { ids: ["allan-garro-law"] }).firms as Row[])[0];
    expect(entry.offices).toEqual([]);
    expect(entry.office_note).toMatch(/matches no office_region/);
    expect(ok("directory_overview").firms_whose_website_gives_no_office_address).toBe(
      firms.filter((item) => item.offices.length === 0).length,
    );
  });
});

describe("a sponsor", () => {
  const list = [
    firm({ id: "zeta", name: "Zeta Legal", sponsored: { since: "2026-11-02", paidThrough: "2027-11-01" } }),
    firm({ id: "alpha", name: "Alpha Abogados" }),
    firm({ id: "mid", name: "Medio & Asociados" }),
  ];
  const withSponsor = createTools(list);

  it("gets no better place, only a flag and a note", () => {
    // The site shows a sponsor first, with a stamp. Here the order stays A to Z.
    expect(findFirms(list, {}).map((entry) => entry.id)).toEqual(["zeta", "alpha", "mid"]);
    const data = ok("search_firms", {}, withSponsor);
    expect(ids(data)).toEqual(["alpha", "mid", "zeta"]);
    expect((data.firms as Row[]).map((line) => line.sponsored)).toEqual([undefined, undefined, true]);
    expect(data.sponsored_note).toMatch(/no better place/);
    expect(ok("search_firms", { name: "alpha" }, withSponsor).sponsored_note).toBeUndefined();
  });

  it("never gives away the dates of the sponsorship", () => {
    const everything = JSON.stringify([
      ok("search_firms", {}, withSponsor),
      ok("get_firms", { ids: ["zeta", "alpha"] }, withSponsor),
      ok("directory_overview", {}, withSponsor),
    ]);
    expect(everything).not.toMatch(/paidThrough|paid_through|2027-11-01|2026-11-02|since/);
    expect((ok("get_firms", { ids: ["zeta"] }, withSponsor).firms as Row[])[0].sponsored).toBe(true);
  });
});

describe("get_firms", () => {
  it("returns the entry as the site shows it", () => {
    const source = firms.find((entry) => entry.id === "niehaus-abogados")!;
    const data = ok("get_firms", { ids: ["niehaus-abogados"] });
    const entry = (data.firms as Row[])[0];
    expect(entry).toMatchObject({
      id: source.id,
      name: source.name,
      website: source.website,
      summary: source.summary,
      offices: [{ city: "San José", region: "San José and the Central Valley" }],
      website_languages: ["Spanish"],
      says_it_works_in: ["Spanish", "English"],
      founded_according_to_the_firm: 1974,
      facts_read_at: source.sources,
      last_checked: source.lastVerified,
    });
    expect(entry.contact).toEqual({
      phone: source.contact!.phone,
      email: source.contact!.email,
      as_published_by_the_firm_read_on: source.contact!.read,
    });
    expect(entry.also_listed_in).toEqual(source.listedIn!.map((listing) => ({ list: listing.label, url: listing.url })));
    expect(data.not_found).toBeUndefined();
  });

  it("links each firm to a search on the site that shows it", () => {
    for (const source of firms) {
      const entry = (ok("get_firms", { ids: [source.id] }).firms as Row[])[0];
      const url = new URL(entry.listing as string);
      expect(url.origin + url.pathname).toBe(`${siteConfig.url}/lawyers`);
      expect(findFirms(firms, filterFromParams(url.searchParams, firms))).toContain(source);
    }
  });

  it("sends only the fields an entry is meant to have", () => {
    const allowed = [
      "id", "name", "website", "summary", "offices", "office_note", "also_has_offices_in", "works_on",
      "website_languages", "says_it_works_in", "founded_according_to_the_firm", "also_listed_in", "contact",
      "contact_note", "facts_read_at", "last_checked", "listing", "sponsored",
    ];
    const contactKeys = ["phone", "whatsapp", "email", "contact_page", "as_published_by_the_firm_read_on"];
    for (let start = 0; start < firms.length; start += MAX_FIRM_IDS) {
      const batch = firms.slice(start, start + MAX_FIRM_IDS).map((entry) => entry.id);
      for (const entry of ok("get_firms", { ids: batch }).firms as Row[]) {
        for (const key of Object.keys(entry)) expect(allowed).toContain(key);
        for (const key of Object.keys((entry.contact as Row | undefined) ?? {})) expect(contactKeys).toContain(key);
      }
    }
  });

  it("takes one id as text, a name written in full, and repeats", () => {
    expect(ids(ok("get_firms", { ids: "niehaus-abogados" }))).toEqual(["niehaus-abogados"]);
    expect(ids(ok("get_firms", { ids: ["Niehaus Abogados", "niehaus-abogados", " niehaus-abogados "] }))).toEqual([
      "niehaus-abogados",
    ]);
  });

  it("reports ids it does not know next to the ones it does", () => {
    const data = ok("get_firms", { ids: ["niehaus-abogados", "no-such-firm"] });
    expect(ids(data)).toEqual(["niehaus-abogados"]);
    expect(data.not_found).toEqual(["no-such-firm"]);
  });

  it("refuses an empty, unknown or oversized request", () => {
    expect(refusal("get_firms", {})).toMatch(/ids must be a list/);
    expect(refusal("get_firms", { ids: [] })).toMatch(/ids must be a list/);
    expect(refusal("get_firms", { ids: [3] })).toMatch(/ids must be a list/);
    expect(refusal("get_firms", { ids: ["no-such-firm"] })).toMatch(/search_firms/);
    const tooMany = firms.slice(0, MAX_FIRM_IDS + 1).map((entry) => entry.id);
    expect(refusal("get_firms", { ids: tooMany })).toMatch(new RegExp(`up to ${MAX_FIRM_IDS}`));
  });
});

describe("directory_overview and embassy_lists", () => {
  it("counts what the directory holds", () => {
    const data = ok("directory_overview");
    expect(data.firms_listed).toBe(firms.length);
    expect(data.address).toBe(siteConfig.url);
    for (const row of data.matters as { id: string; firms: number }[]) {
      expect(row.firms).toBe(ids(ok("search_firms", { matter: row.id })).length);
    }
    for (const row of data.office_regions as { id: string; firms: number }[]) {
      expect(row.firms).toBe(ids(ok("search_firms", { office_region: row.id })).length);
    }
    for (const row of data.languages as { id: string; firms: number }[]) {
      expect(row.firms).toBe(ids(ok("search_firms", { language: row.id })).length);
    }
    for (const row of data.embassy_lists as { id: string; firms: number }[]) {
      expect(row.firms).toBe(ids(ok("search_firms", { embassy_list: row.id })).length);
    }
    expect(JSON.stringify(data)).not.toMatch(PRAISE);
  });

  it("lists every embassy checked, with a filter for the ones that publish names", () => {
    const data = ok("embassy_lists");
    const lists = data.lists as Row[];
    expect(lists.map((row) => row.country)).toEqual(officialLists.map((entry) => entry.country));
    expect(lists.filter((row) => row.embassy_list_filter).map((row) => row.embassy_list_filter)).toEqual(
      definition("search_firms").inputSchema.properties.embassy_list.enum,
    );
    expect(lists.find((row) => row.country === "Canada")!.status).toBe("no list found");
  });

  it("takes no arguments", () => {
    expect(refusal("directory_overview", { verbose: true })).toMatch(/takes no arguments/);
    expect(refusal("embassy_lists", { country: "us" })).toMatch(/takes no arguments/);
  });
});

describe("closing_costs", () => {
  it("gives the calculator's figures for a sale", () => {
    const value = 100_000_000;
    const data = ok("closing_costs", { value });
    const fee = notaryFee(value);
    const charges = transferCharges(value);
    expect(data.value).toEqual({ colones: value });
    expect(data.notary_fee).toMatchObject({
      minimum_fee_before_vat: fee.fee,
      vat: fee.vat,
      minimum_fee_with_vat: fee.total,
      floor_applied: false,
    });
    const transfer = data.property_transfer as Row;
    expect(transfer.taxes_registry_fee_and_stamps).toBe(charges.total);
    expect(transfer.with_the_notary_fee_and_vat).toBe(charges.total + fee.total);
    expect((transfer.charges as Row[]).map((row) => row.amount)).toEqual(charges.rows.map((row) => row.amount));
    expect(data.in_us_dollars_at_the_rate_given).toBeUndefined();
    expect(data.calculator).toBe(`${siteConfig.url}/notary-fee-calculator`);
  });

  it("needs the caller's rate for a value in dollars, and never assumes one", () => {
    expect(refusal("closing_costs", { value: 300_000, currency: "USD" })).toMatch(/exchange_rate is required/);
    const data = ok("closing_costs", { value: 300_000, currency: "USD", exchange_rate: 500 });
    const colones = 150_000_000;
    expect(data.value).toEqual({
      colones,
      us_dollars: 300_000,
      exchange_rate_colones_per_dollar: 500,
      exchange_rate_from: "the caller",
    });
    expect((data.notary_fee as Row).minimum_fee_with_vat).toBe(notaryFee(colones).total);
    const dollars = data.in_us_dollars_at_the_rate_given as Row;
    expect(dollars.minimum_notary_fee_with_vat).toBe(Math.round((notaryFee(colones).total / 500) * 100) / 100);
    expect(data.calculator).toBe(`${siteConfig.url}/notary-fee-calculator?value=300000&currency=USD&rate=500`);
  });

  it("leaves the transfer charges out for an act that is not a sale", () => {
    const data = ok("closing_costs", { value: 50_000_000, act: "half" });
    expect(data.property_transfer).toBeUndefined();
    expect(data.property_transfer_note).toMatch(/general/);
    expect(data.notary_fee).toMatchObject({
      share_of_the_scale_charged: 0.5,
      minimum_fee_before_vat: notaryFee(50_000_000, "half").fee,
    });
    expect((data.figures_checked_on as Row).transfer_charges).toBeUndefined();
  });

  it("applies the floor to a small value", () => {
    expect(ok("closing_costs", { value: 100_000 }).notary_fee).toMatchObject({
      floor_applied: true,
      minimum_fee_before_vat: notaryFee(100_000).fee,
    });
  });

  it("reads a value typed with separators and refuses what is not a positive number", () => {
    expect(ok("closing_costs", { value: "100,000,000" }).value).toEqual({ colones: 100_000_000 });
    expect(refusal("closing_costs", {})).toMatch(/value is required/);
    expect(refusal("closing_costs", { value: -5 })).toMatch(/greater than zero/);
    expect(refusal("closing_costs", { value: "a lot" })).toMatch(/greater than zero/);
    expect(refusal("closing_costs", { value: 1, currency: "EUR" })).toMatch(/CRC \(Costa Rican colones\)/);
    expect(refusal("closing_costs", { value: 2e12 })).toMatch(/larger than this calculator handles/);
    expect(refusal("closing_costs", { value: 3e9, currency: "USD", exchange_rate: 500 })).toMatch(/larger than/);
  });
});

describe("list_guides", () => {
  it("lists every guide with its short answer and address", () => {
    const rows = ok("list_guides").guides as Row[];
    expect(rows).toHaveLength(guides.length);
    for (const [index, row] of rows.entries()) {
      expect(row.title).toBe(guides[index].title);
      expect(row.short_answer).toBe(guides[index].answer);
      expect(row.address).toBe(`${siteConfig.url}/guides/${guides[index].slug}`);
    }
  });
});
