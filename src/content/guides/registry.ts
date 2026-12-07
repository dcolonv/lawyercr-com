/**
 * Every guide's metadata. The body of each guide is the MDX file with the
 * same slug in this folder. A guide exists on the site once it has an entry
 * here, an MDX file, and its slug in src/data/route-slugs.json (the test in
 * src/lib/route-slugs.test.ts fails if they disagree).
 *
 * Relative imports only: this file is loaded by tests without the bundler.
 */
export type GuideCategory = "hiring" | "property" | "residency" | "business" | "documents";

export type GuideMeta = {
  slug: string;
  /** The page's h1 and title tag. */
  title: string;
  /** Written for the search result: 50 to 160 characters, unique. */
  description: string;
  /** The answer in one or two sentences, shown under the title and in lists. */
  answer: string;
  category: GuideCategory;
  /** ISO dates. `updated` is shown on the page and is the date the facts were checked. */
  published: string;
  updated: string;
  /** Ids from src/data/affiliates.ts used in the guide, if any. */
  affiliates?: string[];
};

export const guideCategories: { id: GuideCategory; label: string }[] = [
  { id: "hiring", label: "Hiring a lawyer" },
  { id: "property", label: "Property" },
  { id: "residency", label: "Residency" },
  { id: "business", label: "Companies" },
  { id: "documents", label: "Documents" },
];

export const guides: GuideMeta[] = [];

export const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]));
