import { describe, expect, it } from "vitest";
import type { Firm } from "../data/firm-types";
import {
  filterFromParams,
  findFirms,
  firmLanguages,
  languagesInUse,
  listPages,
  matchesFilter,
  officeCities,
  paramsFromFilter,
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
