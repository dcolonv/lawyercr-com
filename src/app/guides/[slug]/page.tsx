import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Disclosure } from "@/components/AffiliateLink";
import { JsonLd } from "@/components/JsonLd";
import { Container, NotLegalAdvice, PageHeader } from "@/components/Page";
import { CheckedStamp } from "@/components/Stamp";
import { guideBySlug, guideCategories, guides } from "@/content/guides/registry";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, graph, organizationId } from "@/lib/structured-data";
import { absoluteUrl, siteConfig } from "@/site.config";

/** The guides that exist. Anything else is a 404 (see next.config.ts). */
export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug.get(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    article: { published: guide.published, updated: guide.updated },
  });
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = guideBySlug.get(slug);
  if (!guide) notFound();
  // The slug comes from the registry, never from the address bar unchecked.
  const { default: Body } = await import(`@/content/guides/${guide.slug}.mdx`);
  const path = `/guides/${guide.slug}`;
  const trail = [
    { href: "/", label: "Home" },
    { href: "/guides", label: "Guides" },
    { href: path, label: guide.short },
  ];
  const category = guideCategories.find((item) => item.id === guide.category);
  const related = guide.related
    .map((other) => guideBySlug.get(other))
    .filter((other) => other !== undefined);

  return (
    <>
      <PageHeader title={guide.title} trail={trail} lead={guide.answer}>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <CheckedStamp date={guide.updated} />
          <p className="label">
            {category ? `${category.label}. ` : ""}By {siteConfig.name}.{" "}
            <Link href="/how-we-work">How we research and check</Link>.
          </p>
        </div>
      </PageHeader>
      <Container className="pb-14">
        {guide.affiliates && guide.affiliates.length > 0 ? (
          <div className="mb-8">
            <Disclosure />
          </div>
        ) : null}
        <article className="prose">
          <Body />
        </article>
        <div className="mt-10 max-w-text space-y-6">
          <NotLegalAdvice checked={formatDate(guide.updated, "long")} />
          <AdSlot name="guide-end" />
        </div>
        <section aria-labelledby="next" className="mt-12 max-w-text border-t-2 border-ink pt-6">
          <h2 id="next">Read next</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-stamp">
            {related.map((other) => (
              <li key={other.slug}>
                <Link href={`/guides/${other.slug}`}>{other.title}</Link>
              </li>
            ))}
            {guide.directory.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
      <JsonLd
        data={graph(breadcrumbs(trail), {
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          url: absoluteUrl(path),
          mainEntityOfPage: absoluteUrl(path),
          datePublished: guide.published,
          dateModified: guide.updated,
          inLanguage: siteConfig.language,
          image: absoluteUrl("/opengraph-image"),
          author: { "@id": organizationId },
          publisher: { "@id": organizationId },
        })}
      />
    </>
  );
}
