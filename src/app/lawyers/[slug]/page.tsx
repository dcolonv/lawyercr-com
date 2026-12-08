import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { BrowseLinks } from "@/components/directory/BrowseLinks";
import { FirmList } from "@/components/directory/FirmEntry";
import { ListingNotes } from "@/components/directory/ListingNotes";
import { JsonLd } from "@/components/JsonLd";
import { Container, NotLegalAdvice, PageHeader } from "@/components/Page";
import { CheckedStamp } from "@/components/Stamp";
import { feeScheduleSource, listPageContent } from "@/content/list-pages";
import { firms } from "@/data/firms";
import { practiceAreaById, regionById } from "@/data/taxonomy";
import { findFirms, listPages, type DirectoryFilter } from "@/lib/directory";
import { formatDate, latestDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, firmList, graph } from "@/lib/structured-data";

/** The practice-area and region pages that exist. Anything else is a 404 (see next.config.ts). */
export function generateStaticParams() {
  return listPages(firms).map((page) => ({ slug: page.slug }));
}

function resolve(slug: string) {
  const page = listPages(firms).find((candidate) => candidate.slug === slug);
  const content = listPageContent[slug];
  if (!page) return null;
  if (!content) throw new Error(`src/content/list-pages.tsx has no entry for "${slug}"`);
  const taxon = page.kind === "practice" ? practiceAreaById.get(slug) : regionById.get(slug);
  if (!taxon) return null;
  const filter: DirectoryFilter =
    page.kind === "practice" ? { matter: page.slug } : { region: page.slug };
  return { page, content, taxon, filter, list: findFirms(firms, filter) };
}

export async function generateMetadata({ params }: PageProps<"/lawyers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = resolve(slug);
  if (!found) return {};
  return pageMetadata({
    title: found.taxon.listTitle,
    description: found.content.description,
    path: `/lawyers/${slug}`,
  });
}

export default async function ListPage({ params }: PageProps<"/lawyers/[slug]">) {
  const { slug } = await params;
  const found = resolve(slug);
  if (!found) notFound();
  const { page, content, taxon, filter, list } = found;
  const path = `/lawyers/${slug}`;
  const trail = [
    { href: "/", label: "Home" },
    { href: "/lawyers", label: "Find a lawyer" },
    { href: path, label: taxon.short },
  ];
  const checked = latestDate(list.map((firm) => firm.lastVerified));
  const query = page.kind === "practice" ? `matter=${filter.matter}` : `region=${filter.region}`;

  return (
    <>
      <PageHeader title={taxon.listTitle} trail={trail} lead={content.lead} />
      {/* The list comes straight after the answer; the longer explanation follows it. */}
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-2 border-ink pb-3">
          <h2>
            {list.length} {page.kind === "practice" ? "firms that list this work" : "firms with an office here"}
          </h2>
          <CheckedStamp date={checked} />
        </div>
        <p className="label mt-3">
          A to Z{list.some((firm) => firm.sponsored) ? " after any marked Sponsored" : ""}. A
          listing is not a recommendation.{" "}
          <Link href={`/lawyers?${query}`}>
            Narrow this list by {page.kind === "practice" ? "region" : "legal matter"} or language
          </Link>
          .
        </p>
        <div className="mt-2">
          <FirmList firms={list} scope={slug} />
        </div>
      </Container>
      <Container className="pt-12">
        {/* The id carries the slug: a list page the visitor has left stays in the document, hidden. */}
        <section aria-labelledby={`before-you-hire-${slug}`}>
          <h2 id={`before-you-hire-${slug}`} className="max-w-[24ch]">
            Before you hire a lawyer{" "}
            {"need" in taxon ? `for ${taxon.need}` : taxon.listTitle.replace(/^Lawyers /, "")}
          </h2>
          <div className="prose mt-5">{content.body}</div>
        </section>
      </Container>
      <Container className="space-y-14 py-12">
        <section aria-labelledby="related">
          <h2 id="related">Read next</h2>
          <ul className="mt-4 max-w-text list-disc space-y-2 pl-6 marker:text-stamp">
            {content.related.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
          <p className="label mt-5 max-w-text">
            Fee amounts on this page come from{" "}
            <a href={feeScheduleSource.url} target="_blank" rel="noopener">
              {feeScheduleSource.label}
            </a>
            , read on {formatDate(checked, "long")}. They are legal minimums before 13% VAT.
          </p>
          <div className="mt-3">
            <NotLegalAdvice />
          </div>
        </section>
        <section aria-labelledby="browse">
          <h2 id="browse">Other lists</h2>
          <div className="mt-6">
            <BrowseLinks current={slug} />
          </div>
        </section>
        <ListingNotes />
        <AdSlot name="directory-end" />
      </Container>
      <JsonLd data={graph(breadcrumbs(trail), firmList(taxon.listTitle, path, list))} />
    </>
  );
}
