import { guides } from "../content/guides/registry";
import { firms } from "../data/firms";
import { officialListsCheckedOn } from "../data/official-lists";
import { practiceAreaById, regionById } from "../data/taxonomy";
import { firmRegions, listPages } from "./directory";
import { latestDate } from "./format";
import { CONNECT_CHECKED_ON, MCP_URL } from "./mcp/connect";
import { NOTARY_TARIFF } from "./notary-fee";

/**
 * Every indexable page on the site, built from the same data the pages
 * render. The sitemap and llms.txt both read this list, so neither can list
 * a page that does not exist or miss one that does (site-pages.test.ts
 * compares it with the folders under src/app).
 *
 * Relative imports only: tests load this file without the bundler.
 */
export type SitePage = {
  path: string;
  /** How the page is named in llms.txt. */
  title: string;
  /** One line on what a reader gets from it. */
  summary: string;
  /** ISO date the page’s facts were last checked or its text last changed. */
  lastModified: string;
  section: "tools" | "directory" | "guides" | "site";
};

/** The date the trust pages were last edited. Change it when you change them. */
export const TRUST_PAGES_UPDATED = "2026-12-08";
/** The date /verify-a-lawyer was last checked against the two lookups. */
export const VERIFY_PAGE_UPDATED = "2026-12-07";

export function sitePages(): SitePage[] {
  const directoryDate = latestDate(firms.map((firm) => firm.lastVerified));
  const guidesDate = latestDate(guides.map((guide) => guide.updated));

  const tools: SitePage[] = [
    {
      path: "/lawyers",
      title: "Directory of law firms in Costa Rica",
      summary: `${firms.length} law firms and law offices in Costa Rica, searchable by name and filterable by legal matter, region and language. Each entry states only what the firm’s own website says, with the date it was read.`,
      lastModified: directoryDate,
      section: "tools",
    },
    {
      path: "/verify-a-lawyer",
      title: "How to verify a lawyer or notary in Costa Rica",
      summary:
        "Step by step through the bar association’s member lookup and the notary regulator’s register, with the Spanish screen labels explained.",
      lastModified: VERIFY_PAGE_UPDATED,
      section: "tools",
    },
    {
      path: "/notary-fee-calculator",
      title: "Costa Rica notary fee and closing cost calculator",
      summary:
        "The legal minimum notary fee for a deed of any value under Decree 41457-JP, with VAT, transfer tax, registry fee and stamps for a property purchase, each linked to its law.",
      lastModified: NOTARY_TARIFF.checkedOn,
      section: "tools",
    },
    {
      path: "/official-lists",
      title: "Embassy lists of lawyers in Costa Rica",
      summary:
        "Which embassies publish a list of local lawyers, where each list is, and what each embassy says about relying on it.",
      lastModified: officialListsCheckedOn,
      section: "tools",
    },
    {
      path: "/agents",
      title: "Use LawyerCR from an AI agent (MCP server)",
      summary: `How to connect Claude, ChatGPT or another AI assistant to the site’s MCP server at ${MCP_URL}, and what it can ask: firms by matter, region, language or embassy list, contact details, and closing costs. Free, read-only, no sign-in.`,
      lastModified: CONNECT_CHECKED_ON,
      section: "tools",
    },
  ];

  const directory: SitePage[] = listPages(firms).map((page) => {
    const matching =
      page.kind === "practice"
        ? firms.filter((firm) => (firm.practiceAreas as readonly string[]).includes(page.slug))
        : firms.filter((firm) => (firmRegions(firm) as readonly string[]).includes(page.slug));
    const title =
      page.kind === "practice"
        ? practiceAreaById.get(page.slug)!.listTitle
        : regionById.get(page.slug)!.listTitle;
    return {
      path: `/lawyers/${page.slug}`,
      title,
      summary: `${page.count} listed firms, with what this kind of work involves for a foreigner and what to check first.`,
      lastModified: latestDate(matching.map((firm) => firm.lastVerified)),
      section: "directory",
    };
  });

  const guidePages: SitePage[] = [
    {
      path: "/guides",
      title: "Guides to hiring a lawyer in Costa Rica",
      summary: "All guides, grouped by task.",
      lastModified: guidesDate,
      section: "guides",
    },
    ...guides.map(
      (guide): SitePage => ({
        path: `/guides/${guide.slug}`,
        title: guide.title,
        summary: guide.answer,
        lastModified: guide.updated,
        section: "guides",
      }),
    ),
  ];

  const site: SitePage[] = [
    {
      path: "/about",
      title: "About LawyerCR",
      summary: "What the site is, who it is for, how it is made and who answers for it.",
    },
    {
      path: "/how-we-work",
      title: "How we choose and check firms",
      summary:
        "The listing rule, what is recorded about a firm, how to get an entry corrected or removed, and how the guides are researched.",
    },
    {
      path: "/disclosure",
      title: "How this site earns money",
      summary: "Which revenue streams are active today, which are planned, and what is never for sale.",
    },
    {
      path: "/advertise",
      title: "Sponsored listings",
      summary: "What a labeled sponsored listing is, what it may contain, and how a firm asks for one.",
    },
    { path: "/contact", title: "Contact", summary: "How to report an error, ask for a change or removal, or suggest a firm." },
    { path: "/privacy", title: "Privacy", summary: "What the site collects (very little) and what it does not." },
    { path: "/terms", title: "Terms of use", summary: "The conditions for using the site, including that it is not legal advice." },
  ].map((page) => ({ ...page, lastModified: TRUST_PAGES_UPDATED, section: "site" as const }));

  const all = [...tools, ...directory, ...guidePages, ...site];
  const home: SitePage = {
    path: "/",
    title: "LawyerCR",
    summary: "Find a law firm in Costa Rica by legal matter, region and language, and check a lawyer’s license before you hire.",
    lastModified: latestDate(all.map((page) => page.lastModified)),
    section: "tools",
  };
  return [home, ...all];
}
