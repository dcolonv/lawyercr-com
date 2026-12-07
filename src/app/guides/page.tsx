import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHeader } from "@/components/Page";
import { guideCategories, guides } from "@/content/guides/registry";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, graph } from "@/lib/structured-data";
import { absoluteUrl } from "@/site.config";

const path = "/guides";
const trail = [
  { href: "/", label: "Home" },
  { href: path, label: "Guides" },
];

export const metadata = pageMetadata({
  title: "Guides to hiring a lawyer in Costa Rica",
  description:
    "Plain guides for foreigners: what lawyers and notaries do in Costa Rica, what the law lets them charge, and where a lawyer is needed for property, residency and companies.",
  path,
});

export default function GuidesPage() {
  const groups = guideCategories
    .map((category) => ({
      ...category,
      items: guides.filter((guide) => guide.category === category.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <PageHeader
        title="Guides"
        trail={trail}
        lead="What a lawyer and a notary do in Costa Rica, what the law lets them charge, and when you need one. Each guide starts with the answer, links the law it relies on, and shows the date its facts were checked."
      />
      <Container className="pb-16">
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`group-${group.id}`} className="border-t border-rule py-9">
            <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[14rem_1fr]">
              <h2 id={`group-${group.id}`} className="text-[1.625rem]">
                {group.label}
              </h2>
              <ul className="space-y-7">
                {group.items.map((guide) => (
                  <li key={guide.slug} className="max-w-text">
                    <h3>
                      <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                    </h3>
                    <p className="mt-2 text-[1.0625rem] leading-[1.55]">{guide.answer}</p>
                    <p className="label mt-1.5">Checked {formatDate(guide.updated)}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
        <section className="border-t border-rule pt-9">
          <p className="max-w-text">
            Looking for a firm? <Link href="/lawyers">Search the directory</Link>. About to sign?{" "}
            <Link href="/verify-a-lawyer">Verify the lawyer or notary first</Link>, and work out
            the closing costs with the <Link href="/notary-fee-calculator">fee calculator</Link>.
          </p>
        </section>
      </Container>
      <JsonLd
        data={graph(breadcrumbs(trail), {
          "@type": "ItemList",
          name: "Guides to hiring a lawyer in Costa Rica",
          url: absoluteUrl(path),
          itemListElement: guides.map((guide, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: guide.title,
            url: absoluteUrl(`/guides/${guide.slug}`),
          })),
        })}
      />
    </>
  );
}
