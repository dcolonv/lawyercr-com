import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import routeSlugs from "../data/route-slugs.json";
import { sitePages } from "./site-pages";

const appDir = path.join(__dirname, "../app");

/** Routes that have a page.tsx, as URL patterns ("/guides/[slug]"). */
function pageRoutes(dir = appDir, prefix = ""): string[] {
  const routes: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) {
      routes.push(...pageRoutes(full, `${prefix}/${name}`));
    } else if (name === "page.tsx") {
      routes.push(prefix || "/");
    }
  }
  return routes;
}

/** Pages that exist but are deliberately kept out of the sitemap. */
const NOT_LISTED = ["/not-found-page"];

describe("sitePages", () => {
  const pages = sitePages();
  const paths = pages.map((page) => page.path);

  it("lists every page under src/app, and nothing else", () => {
    const expected = pageRoutes()
      .filter((route) => !NOT_LISTED.includes(route))
      .flatMap((route) => {
        if (route === "/guides/[slug]") return routeSlugs.guides.map((slug) => `/guides/${slug}`);
        if (route === "/lawyers/[slug]") return routeSlugs.lawyers.map((slug) => `/lawyers/${slug}`);
        expect(route).not.toContain("[");
        return [route];
      });
    expect([...paths].sort()).toEqual([...expected].sort());
  });

  it("has no duplicates and complete entries", () => {
    expect(new Set(paths).size).toBe(paths.length);
    for (const page of pages) {
      expect(page.path.startsWith("/")).toBe(true);
      expect(page.title.length).toBeGreaterThan(3);
      expect(page.summary.length).toBeGreaterThan(20);
      expect(page.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
