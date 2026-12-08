import { firms } from "@/data/firms";
import { MCP_URL } from "@/lib/mcp/connect";
import { sitePages, type SitePage } from "@/lib/site-pages";
import { absoluteUrl, siteConfig } from "@/site.config";

const SECTIONS: { id: SitePage["section"]; heading: string }[] = [
  { id: "tools", heading: "Directory and tools" },
  { id: "directory", heading: "Firms by legal matter and region" },
  { id: "guides", heading: "Guides" },
  { id: "site", heading: "About the site" },
];

/**
 * A plain-text map of the site for AI assistants (llmstxt.org). Built from
 * the same list as the sitemap. An experimental convention: nothing is known
 * to depend on it.
 */
export function GET() {
  const pages = sitePages().filter((page) => page.path !== "/");
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `${siteConfig.name} is an independent publication in English for foreigners who need a lawyer or notary in Costa Rica. It lists ${firms.length} law firms and records only what each firm states on its own website, with the date it was read. It does not rate or rank firms, and it is not a law firm. Legal facts in the guides and the calculator are taken from Costa Rican statutes, decrees and official pages, which are linked from the page that uses them, and every page shows the date its facts were checked. Amounts in colones are legal minimums before 13% VAT unless a page says otherwise.`,
    "",
    `AI agents can query the directory directly instead of reading pages: an MCP server at ${MCP_URL} (Streamable HTTP, no sign-in, read-only) searches firms by name, legal matter, office region, language and embassy list, returns each firm's contact details and sources, and works out notary fees and closing costs. Results are in alphabetical order, which is not a ranking. How to connect: ${absoluteUrl("/agents")}`,
    "",
  ];
  for (const section of SECTIONS) {
    const inSection = pages.filter((page) => page.section === section.id);
    if (inSection.length === 0) continue;
    lines.push(`## ${section.heading}`, "");
    for (const page of inSection) {
      lines.push(`- [${page.title}](${absoluteUrl(page.path)}): ${page.summary}`);
    }
    lines.push("");
  }
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
