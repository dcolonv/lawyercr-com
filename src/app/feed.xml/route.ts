import { guides } from "@/content/guides/registry";
import { latestDate } from "@/lib/format";
import { absoluteUrl, siteConfig } from "@/site.config";

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Noon UTC on the given ISO date, in the format RSS wants. */
const rssDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toUTCString();

/** RSS 2.0 feed of the guides, newest first. */
export function GET() {
  const items = [...guides]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map((guide) => {
      const url = absoluteUrl(`/guides/${guide.slug}`);
      return `    <item>
      <title>${escape(guide.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rssDate(guide.published)}</pubDate>
      <description>${escape(guide.answer)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(siteConfig.name)}: guides</title>
    <link>${absoluteUrl("/guides")}</link>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml" />
    <description>${escape("Plain guides to hiring a lawyer or notary in Costa Rica, each with its sources.")}</description>
    <language>${siteConfig.language}</language>
    <lastBuildDate>${rssDate(latestDate(guides.map((guide) => guide.updated)))}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
