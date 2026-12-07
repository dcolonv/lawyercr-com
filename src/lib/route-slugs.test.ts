import { describe, expect, it } from "vitest";
import { guides } from "../content/guides/registry";
import { firms } from "../data/firms";
import routeSlugs from "../data/route-slugs.json";
import { listPages } from "./directory";

/**
 * next.config.ts cannot import the data files, so it reads the slugs that
 * exist under /guides and /lawyers from route-slugs.json and sends every
 * other slug to the 404 page. If this test fails, a page exists that the
 * config would hide, or the config allows a page that does not exist:
 * update src/data/route-slugs.json to the list printed below.
 */
describe("route-slugs.json", () => {
  it("lists exactly the guides in the registry", () => {
    expect(routeSlugs.guides).toEqual(guides.map((guide) => guide.slug));
  });

  it("lists exactly the practice and region pages the firm data produces", () => {
    expect(routeSlugs.lawyers).toEqual(listPages(firms).map((page) => page.slug));
  });

  it("has no slug that could collide or break the pattern", () => {
    for (const slug of [...routeSlugs.guides, ...routeSlugs.lawyers]) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
    expect(new Set(routeSlugs.lawyers).size).toBe(routeSlugs.lawyers.length);
    expect(new Set(routeSlugs.guides).size).toBe(routeSlugs.guides.length);
  });
});
