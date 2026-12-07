/**
 * Every guide’s metadata. The body of each guide is the MDX file with the
 * same slug in this folder. A guide exists on the site once it has an entry
 * here, an MDX file, and its slug in src/data/route-slugs.json (the test in
 * src/lib/route-slugs.test.ts fails if they disagree).
 *
 * Relative imports only: this file is loaded by tests without the bundler.
 */
export type GuideCategory = "hiring" | "property" | "residency" | "business" | "documents";

export type GuideMeta = {
  slug: string;
  /** The page’s h1 and title tag. */
  title: string;
  /** A few words for the breadcrumb. */
  short: string;
  /** Written for the search result: 50 to 160 characters, unique. */
  description: string;
  /** The answer in one or two sentences, shown under the title and in lists. */
  answer: string;
  category: GuideCategory;
  /** ISO dates. `updated` is shown on the page and is the date the facts were checked. */
  published: string;
  updated: string;
  /** Ids from src/data/affiliates.ts used in the guide, if any. Shows the disclosure above the text. */
  affiliates?: string[];
  /** Slugs of other guides to read next. */
  related: string[];
  /** Links into the directory and tools, shown after the related guides. */
  directory: { href: string; label: string }[];
};

export const guideCategories: { id: GuideCategory; label: string }[] = [
  { id: "hiring", label: "Hiring a lawyer" },
  { id: "property", label: "Property" },
  { id: "residency", label: "Residency" },
  { id: "business", label: "Companies" },
  { id: "documents", label: "Documents" },
];

export const guides: GuideMeta[] = [
  {
    slug: "how-to-choose-a-lawyer-costa-rica",
    title: "How to choose a lawyer in Costa Rica",
    short: "Choosing a lawyer",
    description: "A step-by-step way to pick a lawyer in Costa Rica: build a shortlist, verify the license, ask about fees and conflicts in writing, and know when to walk away.",
    answer: "Decide exactly what you need done, shortlist three firms from sources that do not depend on each other, verify each lawyer’s license, and compare their written answers on who does the work and what it costs.",
    category: "hiring",
    published: "2026-12-07",
    updated: "2026-12-07",
    related: ["lawyer-vs-notary-costa-rica", "lawyer-fees-costa-rica", "complaint-against-lawyer-costa-rica"],
    directory: [
      { href: "/lawyers", label: "Search the directory of law firms" },
      { href: "/verify-a-lawyer", label: "Verify a lawyer or notary" },
      { href: "/official-lists", label: "Embassy lists of lawyers" },
    ],
  },
  {
    slug: "lawyer-vs-notary-costa-rica",
    title: "Lawyer or notary in Costa Rica: who does what",
    short: "Lawyer or notary",
    description: "In Costa Rica a notary is a specialist lawyer who drafts and registers deeds and must be impartial. What each one does, and when you need your own lawyer.",
    answer: "A Costa Rican notary is a lawyer with a further qualification who writes, authorizes and registers deeds, and who must be impartial toward everyone in the deal. A lawyer acts for you alone. Property and company deals need a notary, and you choose whether to have your own lawyer too.",
    category: "hiring",
    published: "2026-12-07",
    updated: "2026-12-07",
    related: ["lawyer-to-buy-property-costa-rica", "lawyer-fees-costa-rica", "power-of-attorney-costa-rica"],
    directory: [
      { href: "/verify-a-lawyer", label: "Verify a lawyer or notary" },
      { href: "/notary-fee-calculator", label: "Notary fee calculator" },
      { href: "/lawyers/notary", label: "Firms that offer notary services" },
    ],
  },
  {
    slug: "lawyer-fees-costa-rica",
    title: "How lawyer fees work in Costa Rica",
    short: "Lawyer fees",
    description: "Costa Rica sets legal minimum fees for lawyers and notaries. The hourly minimum, fixed minimums for common work, the percentage scales, and your rights on fees.",
    answer: "Lawyers and notaries in Costa Rica may not charge less than the minimums in a national fee schedule. The hourly minimum is ₡90,750 before VAT, common tasks have fixed minimums, and deeds and lawsuits follow percentage scales.",
    category: "hiring",
    published: "2026-12-07",
    updated: "2026-12-07",
    related: ["how-to-choose-a-lawyer-costa-rica", "lawyer-vs-notary-costa-rica", "complaint-against-lawyer-costa-rica"],
    directory: [
      { href: "/notary-fee-calculator", label: "Notary fee calculator" },
      { href: "/lawyers", label: "Search the directory of law firms" },
    ],
  },
  {
    slug: "complaint-against-lawyer-costa-rica",
    title: "How to complain about a lawyer in Costa Rica",
    short: "Complaints",
    description: "Where to complain about a lawyer or a notary in Costa Rica, what to include, the two-year time limits, and what the bar and the notarial courts can order.",
    answer: "Complaints about a lawyer go to the Fiscalía of the Colegio de Abogados y Abogadas, in Spanish, within two years of learning of the problem. Complaints about a notary’s work go to the notarial courts or the Dirección Nacional de Notariado, within two years of the act.",
    category: "hiring",
    published: "2026-12-07",
    updated: "2026-12-07",
    related: ["lawyer-fees-costa-rica", "how-to-choose-a-lawyer-costa-rica", "lawyer-vs-notary-costa-rica"],
    directory: [
      { href: "/verify-a-lawyer", label: "Verify a lawyer or notary" },
      { href: "/official-lists", label: "Embassy lists of lawyers" },
    ],
  },
  {
    slug: "lawyer-to-buy-property-costa-rica",
    title: "Do you need a lawyer to buy property in Costa Rica?",
    short: "Buying property",
    description: "You need a notary to buy property in Costa Rica, and your own lawyer is optional but wise. What each does, the beach-zone rule, and closing costs worked out.",
    answer: "You need a notary, because land changes hands by a public deed that only a notary can authorize. No law makes you hire your own lawyer as well, but the notary must be impartial, so a buyer who wants someone on their side hires one.",
    category: "property",
    published: "2026-12-07",
    updated: "2026-12-07",
    affiliates: ["wise"],
    related: ["lawyer-vs-notary-costa-rica", "power-of-attorney-costa-rica", "company-formation-costa-rica-lawyer"],
    directory: [
      { href: "/notary-fee-calculator", label: "Work out the closing costs" },
      { href: "/lawyers/real-estate", label: "Real estate lawyers in Costa Rica" },
      { href: "/verify-a-lawyer", label: "Verify a lawyer or notary" },
    ],
  },
  {
    slug: "lawyer-for-costa-rica-residency",
    title: "Do you need a lawyer for Costa Rica residency?",
    short: "Residency",
    description: "No rule says you must hire a lawyer to apply for residency in Costa Rica. The routes, income tests, documents, government fees, and when a lawyer helps.",
    answer: "No official source says you must hire a lawyer. You can file yourself and sign in front of the immigration official, or have a representative file with a special power of attorney. Most of the work is collecting apostilled, translated documents.",
    category: "residency",
    published: "2026-12-07",
    updated: "2026-12-07",
    affiliates: ["safetywing-nomad-insurance"],
    related: ["apostille-costa-rica", "power-of-attorney-costa-rica", "lawyer-fees-costa-rica"],
    directory: [
      { href: "/lawyers/immigration", label: "Immigration lawyers in Costa Rica" },
      { href: "/verify-a-lawyer", label: "Verify a lawyer or notary" },
    ],
  },
  {
    slug: "company-formation-costa-rica-lawyer",
    title: "Forming a company in Costa Rica: the lawyer’s role",
    short: "Forming a company",
    description: "A Costa Rican company is formed by a notary’s deed. S.A. versus S.R.L., the end of the resident agent rule, and the yearly tax and filings owners must keep up.",
    answer: "A company is formed by a public deed before a notary, published and registered, so a notary is required and the legal minimum fee is ₡181,500. A resident agent is no longer required. The yearly tax and filings matter more than the formation.",
    category: "business",
    published: "2026-12-07",
    updated: "2026-12-07",
    related: ["power-of-attorney-costa-rica", "lawyer-to-buy-property-costa-rica", "lawyer-fees-costa-rica"],
    directory: [
      { href: "/lawyers/corporate", label: "Corporate lawyers in Costa Rica" },
      { href: "/verify-a-lawyer", label: "Verify a lawyer or notary" },
    ],
  },
  {
    slug: "power-of-attorney-costa-rica",
    title: "Power of attorney in Costa Rica: the four kinds",
    short: "Power of attorney",
    description: "The four kinds of power of attorney in Costa Rican law, which one a purchase or sale needs, and how to grant one from abroad through a consul or an apostille.",
    answer: "Costa Rican law has four kinds of power of attorney, from one that covers a single named act to one that covers everything you own. A one-off purchase or sale needs only a special power in a public deed, which you can sign abroad before a Costa Rican consul or a local notary with an apostille.",
    category: "documents",
    published: "2026-12-07",
    updated: "2026-12-07",
    related: ["apostille-costa-rica", "lawyer-to-buy-property-costa-rica", "lawyer-vs-notary-costa-rica"],
    directory: [
      { href: "/lawyers/notary", label: "Firms that offer notary services" },
      { href: "/verify-a-lawyer", label: "Verify a lawyer or notary" },
    ],
  },
  {
    slug: "apostille-costa-rica",
    title: "Apostille for Costa Rica: who issues it and when",
    short: "Apostille",
    description: "An apostille is issued by the country a document comes from. Which papers need one for Costa Rica, the six-month rule, and how Spanish translation works.",
    answer: "An apostille is issued by the country the document comes from, so papers for use in Costa Rica are apostilled at home, before you travel. Documents that are not in Spanish also need a translation by an official translator or a notary.",
    category: "documents",
    published: "2026-12-07",
    updated: "2026-12-07",
    related: ["lawyer-for-costa-rica-residency", "power-of-attorney-costa-rica", "lawyer-vs-notary-costa-rica"],
    directory: [
      { href: "/lawyers/immigration", label: "Immigration lawyers in Costa Rica" },
      { href: "/lawyers/notary", label: "Firms that offer notary services" },
    ],
  },
];

export const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]));
