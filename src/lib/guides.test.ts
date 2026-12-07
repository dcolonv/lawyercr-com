import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { guideCategories, guides } from "../content/guides/registry";
import { affiliates } from "../data/affiliates";
import routeSlugs from "../data/route-slugs.json";

const folder = path.join(__dirname, "../content/guides");
const body = (slug: string) => readFileSync(path.join(folder, `${slug}.mdx`), "utf8");

/** Words that mark filler or a sales voice. A guide states facts. */
const FILLER =
  /\b(delve|leverage|robust|comprehensive|crucial|pivotal|seamless|furthermore|moreover|navigate|utilize|in conclusion|it is worth noting|rest assured|world-class|hassle-free)\b/i;

describe("guides", () => {
  it("has at least one guide and unique slugs and titles", () => {
    expect(guides.length).toBeGreaterThan(0);
    expect(new Set(guides.map((guide) => guide.slug)).size).toBe(guides.length);
    expect(new Set(guides.map((guide) => guide.title)).size).toBe(guides.length);
    expect(new Set(guides.map((guide) => guide.description)).size).toBe(guides.length);
  });

  for (const guide of guides) {
    describe(guide.slug, () => {
      it("has a body file", () => {
        expect(existsSync(path.join(folder, `${guide.slug}.mdx`))).toBe(true);
      });

      it("has complete metadata", () => {
        expect(guide.title.length).toBeGreaterThan(10);
        expect(guide.title.length).toBeLessThanOrEqual(55);
        expect(guide.description.length).toBeGreaterThanOrEqual(50);
        expect(guide.description.length).toBeLessThanOrEqual(160);
        expect(guide.answer.length).toBeGreaterThan(60);
        expect(guide.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(guide.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(guide.updated >= guide.published).toBe(true);
        expect(guideCategories.some((category) => category.id === guide.category)).toBe(true);
      });

      it("links only to guides and pages that exist", () => {
        for (const slug of guide.related) {
          expect(routeSlugs.guides).toContain(slug);
          expect(slug).not.toBe(guide.slug);
        }
        const text = body(guide.slug);
        for (const [, slug] of text.matchAll(/\]\(\/guides\/([a-z0-9-]+)\)/g)) {
          expect(routeSlugs.guides).toContain(slug);
        }
        for (const [, slug] of text.matchAll(/\]\(\/lawyers\/([a-z0-9-]+)\)/g)) {
          expect(routeSlugs.lawyers).toContain(slug);
        }
        for (const link of guide.directory) {
          const match = /^\/lawyers\/([a-z0-9-]+)$/.exec(link.href);
          if (match) expect(routeSlugs.lawyers).toContain(match[1]);
        }
      });

      it("declares exactly the commercial links it contains", () => {
        const used = [...body(guide.slug).matchAll(/<AffiliateLink id="([^"]+)"/g)].map(
          ([, id]) => id,
        );
        for (const id of used) expect(Object.keys(affiliates)).toContain(id);
        expect([...new Set(used)].sort()).toEqual([...(guide.affiliates ?? [])].sort());
      });

      it("starts with a section, cites sources and keeps to the house style", () => {
        const text = body(guide.slug);
        expect(text.trimStart().startsWith("## ")).toBe(true);
        expect(text).toContain("## Sources");
        expect(text).not.toMatch(/—/);
        expect(text).not.toMatch(FILLER);
        // The page template prints the h1; a guide body has none.
        expect(text).not.toMatch(/^# /m);
      });
    });
  }
});
