import { describe, expect, it } from "vitest";
import type { Firm } from "../data/firm-types";
import { firms } from "../data/firms";
import {
  MAX_NAME_QUERY,
  filterFromParams,
  findFirms,
  firmLanguages,
  languagesInUse,
  listPages,
  matchesFilter,
  matchesName,
  nameQuery,
  officeCities,
  paramsFromFilter,
  searchWords,
  sortFirms,
  widerFilters,
} from "./directory";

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

const sample: Firm[] = [
  firm({ id: "zeta", name: "Zeta Legal", practiceAreas: ["real-estate", "notary"], siteLanguages: ["en", "es"] }),
  firm({
    id: "alfa",
    name: "Álfa Abogados",
    practiceAreas: ["real-estate", "immigration"],
    offices: [
      { city: "Tamarindo", region: "guanacaste" },
      { city: "Nosara", region: "guanacaste" },
      { city: "Escazú", region: "central-valley" },
    ],
    siteLanguages: ["es"],
    statedLanguages: ["fr", "es"],
  }),
  firm({ id: "beta", name: "beta law", practiceAreas: ["immigration"], siteLanguages: ["en"] }),
  firm({
    id: "paid",
    name: "Paid Firm",
    practiceAreas: ["real-estate"],
    siteLanguages: ["en"],
    sponsored: { since: "2026-12-01", paidThrough: "2027-12-01" },
  }),
];

describe("matchesFilter", () => {
  it("matches everything with an empty filter", () => {
    expect(sample.every((f) => matchesFilter(f, {}))).toBe(true);
  });
  it("filters by matter, region and language together", () => {
    expect(findFirms(sample, { matter: "real-estate" }).map((f) => f.id)).toEqual(["paid", "alfa", "zeta"]);
    expect(findFirms(sample, { region: "guanacaste" }).map((f) => f.id)).toEqual(["alfa"]);
    expect(findFirms(sample, { matter: "immigration", lang: "en" }).map((f) => f.id)).toEqual(["beta"]);
    expect(findFirms(sample, { matter: "notary", region: "guanacaste" })).toEqual([]);
  });
  it("counts a language the firm states or publishes in", () => {
    expect(firmLanguages(sample[1]).sort()).toEqual(["es", "fr"]);
    expect(findFirms(sample, { lang: "fr" }).map((f) => f.id)).toEqual(["alfa"]);
  });
});

describe("searching by name", () => {
  const found = (typed: string) => findFirms(firms, { q: typed }).map((f) => f.name);

  it("reads words without case, accents or punctuation", () => {
    expect(searchWords("  Meléndez & Bonilla ")).toEqual(["melendez", "bonilla"]);
    expect(searchWords("Kelso.Legal")).toEqual(["kelso", "legal"]);
    expect(searchWords("& . -")).toEqual([]);
  });
  it("finds a name typed without its accents or in another case", () => {
    expect(found("melendez")).toEqual(["Meléndez & Bonilla"]);
    expect(found("CANAS")).toEqual(["Facio & Cañas"]);
    expect(found("Cañas")).toEqual(["Facio & Cañas"]);
  });
  it("finds part of a word, and words in any order", () => {
    expect(found("zurch")).toEqual(["Zurcher Odio & Raven"]);
    expect(found("raven odio")).toEqual(["Zurcher Odio & Raven"]);
    expect(found("tiffer")).toEqual(["Despacho Legal del Prof. Dr. Carlos Tiffer"]);
  });
  it("finds a name however its punctuation and spacing are typed", () => {
    for (const typed of ["reb", "reb abogados", "re&b abog"]) expect(found(typed)).toEqual(["RE&B Abogados"]);
    // Two very short words are each inside other names too ("Libre Verdad"); the firm is still found.
    for (const typed of ["re&b", "RE & B"]) expect(found(typed)).toContain("RE&B Abogados");
    for (const typed of ["kelso legal", "kelsolegal", "kelso.legal"]) expect(found(typed)).toEqual(["Kelso.Legal"]);
    for (const typed of ["garcia bodan", "garciabodan"]) expect(found(typed)).toEqual(["GarciaBodan"]);
    expect(found("aglegal")).toEqual(["AG Legal"]);
  });
  it("needs every typed word", () => {
    expect(found("arias")).toEqual(["Arias"]);
    expect(found("arias legal")).toEqual([]);
    expect(found("no such firm")).toEqual([]);
  });
  it("keeps the list in order and combines with the other filters", () => {
    const legal = found("legal");
    expect(legal.length).toBeGreaterThan(3);
    expect(legal).toEqual(sortFirms(firms).map((f) => f.name).filter((name) => legal.includes(name)));
    expect(findFirms(sample, { q: "abogados", matter: "immigration" }).map((f) => f.id)).toEqual(["alfa"]);
    expect(findFirms(sample, { q: "abogados", matter: "notary" })).toEqual([]);
  });
  it("matches everything when nothing searchable was typed", () => {
    expect(matchesName("Arias", "")).toBe(true);
    expect(matchesName("Arias", " & ")).toBe(true);
    expect(nameQuery("  ")).toBeUndefined();
    expect(nameQuery(" & ")).toBeUndefined();
    expect(nameQuery(undefined)).toBeUndefined();
  });
  it("tidies what was typed and caps its length", () => {
    expect(nameQuery("  Facio   &  Cañas ")).toBe("Facio & Cañas");
    expect(nameQuery("x".repeat(200))).toHaveLength(MAX_NAME_QUERY);
  });
  it.each(firms.map((f) => [f.name]))("finds %s by its own name", (name) => {
    expect(found(name)).toContain(name);
    expect(found(name.toUpperCase())).toContain(name);
  });
});

describe("sortFirms", () => {
  it("puts sponsored firms first, then orders by name ignoring case and accents", () => {
    expect(sortFirms(sample).map((f) => f.id)).toEqual(["paid", "alfa", "beta", "zeta"]);
  });
  it("does not change the list it is given", () => {
    const before = sample.map((f) => f.id);
    sortFirms(sample);
    expect(sample.map((f) => f.id)).toEqual(before);
  });
});

describe("languagesInUse", () => {
  it("lists English first, then the rest by English name", () => {
    expect(languagesInUse(sample)).toEqual(["en", "fr", "es"]);
  });
  it("drops codes without a name", () => {
    expect(languagesInUse([firm({ id: "x", name: "X", siteLanguages: ["xx"] })])).toEqual([]);
  });
});

describe("URL state", () => {
  it("reads a filter from a query string and ignores unknown values", () => {
    const params = new URLSearchParams("matter=real-estate&region=atlantis&lang=fr&other=1");
    expect(filterFromParams(params, sample)).toEqual({ matter: "real-estate", lang: "fr" });
  });
  it("reads the plain-object form that pages receive", () => {
    expect(filterFromParams({ matter: ["immigration", "tax"], region: "guanacaste" }, sample)).toEqual({
      matter: "immigration",
      region: "guanacaste",
    });
  });
  it("ignores a language no listed firm offers", () => {
    expect(filterFromParams(new URLSearchParams("lang=de"), sample)).toEqual({});
  });
  it("round-trips", () => {
    const filter = { matter: "real-estate", region: "guanacaste", lang: "fr" } as const;
    expect(filterFromParams(new URLSearchParams(paramsFromFilter(filter)), sample)).toEqual(filter);
    expect(paramsFromFilter({})).toBe("");
  });
  it("round-trips a typed name with its accents and punctuation", () => {
    const filter = { q: "RE&B Cañas", matter: "real-estate" } as const;
    expect(paramsFromFilter(filter)).toBe("q=RE%26B+Ca%C3%B1as&matter=real-estate");
    expect(filterFromParams(new URLSearchParams(paramsFromFilter(filter)), sample)).toEqual(filter);
  });
  it("tidies a name read from the address and drops one with nothing to search for", () => {
    expect(filterFromParams(new URLSearchParams("q=++arias++law+"), sample)).toEqual({ q: "arias law" });
    expect(filterFromParams(new URLSearchParams("q=%26%26"), sample)).toEqual({});
    expect(filterFromParams(new URLSearchParams(`q=${"x".repeat(500)}`), sample).q).toHaveLength(MAX_NAME_QUERY);
    expect(paramsFromFilter({ q: " & " })).toBe("");
  });
});

describe("listPages", () => {
  it("creates a page only where at least three firms match", () => {
    const pages = listPages(sample);
    expect(pages).toEqual([
      { kind: "practice", slug: "real-estate", count: 3 },
      { kind: "region", slug: "central-valley", count: 4 },
    ]);
  });
  it("counts a firm once per region however many offices it has there", () => {
    const three = [1, 2, 3].map((n) =>
      firm({ id: `g${n}`, name: `G${n}`, offices: [{ city: "Liberia", region: "guanacaste" }] }),
    );
    expect(listPages([sample[1], ...three.slice(0, 1)]).some((p) => p.slug === "guanacaste")).toBe(false);
    expect(listPages([sample[1], ...three.slice(0, 2)]).find((p) => p.slug === "guanacaste")?.count).toBe(3);
  });
});

describe("widerFilters", () => {
  it("offers the matter alone and the region alone when both were set", () => {
    expect(widerFilters({ matter: "tax", region: "caribbean" })).toEqual([{ matter: "tax" }, { region: "caribbean" }]);
  });
  it("offers nothing narrower than what was asked", () => {
    expect(widerFilters({ matter: "tax" })).toEqual([]);
    expect(widerFilters({ lang: "de" })).toEqual([]);
    expect(widerFilters({ matter: "tax", lang: "de" })).toEqual([{ matter: "tax" }]);
  });
  it("offers the typed name alone first, and nothing wider for a name by itself", () => {
    expect(widerFilters({ q: "arias", matter: "tax" })).toEqual([{ q: "arias" }]);
    expect(widerFilters({ q: "arias", matter: "tax", region: "caribbean" })).toEqual([
      { q: "arias" },
      { matter: "tax" },
      { region: "caribbean" },
    ]);
    expect(widerFilters({ q: "arias" })).toEqual([]);
  });
});

describe("a firm whose site gives no office address", () => {
  const nowhere = firm({ id: "n", name: "Nowhere Legal", offices: [], siteLanguages: ["en"] });
  const list = [...sample, nowhere];

  it("is in the full list and found by name, matter and language", () => {
    expect(findFirms(list, {})).toContain(nowhere);
    expect(findFirms(list, { q: "nowhere" })).toEqual([nowhere]);
    expect(findFirms(list, { matter: "corporate", lang: "en" })).toContain(nowhere);
  });

  it("matches no region, because the filter is about offices", () => {
    for (const region of ["central-valley", "guanacaste", "central-pacific", "south-pacific", "caribbean", "northern"] as const) {
      expect(findFirms(list, { region })).not.toContain(nowhere);
    }
    expect(officeCities(nowhere)).toEqual([]);
  });
});

describe("officeCities", () => {
  it("keeps the order given and drops repeats", () => {
    expect(
      officeCities(
        firm({
          id: "c",
          name: "C",
          offices: [
            { city: "Escazú", region: "central-valley" },
            { city: "Jacó", region: "central-pacific" },
            { city: "Escazú", region: "central-valley" },
          ],
        }),
      ),
    ).toEqual(["Escazú", "Jacó"]);
  });
});
