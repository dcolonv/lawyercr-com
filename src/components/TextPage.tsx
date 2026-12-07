import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHeader } from "@/components/Page";
import { formatDate } from "@/lib/format";
import { breadcrumbs, graph } from "@/lib/structured-data";
import { siteConfig } from "@/site.config";

/** The site’s contact address as a mail link. */
export function Mail({ subject }: { subject?: string }) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return <a href={`mailto:${siteConfig.contactEmail}${query}`}>{siteConfig.contactEmail}</a>;
}

/** A page of plain text: the trust pages. */
export function TextPage({
  path,
  title,
  crumb,
  lead,
  updated,
  children,
}: {
  path: string;
  title: string;
  /** Short name for the breadcrumb. */
  crumb: string;
  lead: ReactNode;
  /** ISO date the page was last changed. */
  updated: string;
  children: ReactNode;
}) {
  const trail = [
    { href: "/", label: "Home" },
    { href: path, label: crumb },
  ];
  return (
    <>
      <PageHeader title={title} trail={trail} lead={lead} />
      <Container className="pb-16">
        <div className="prose">
          {children}
          <p className="label">Last updated {formatDate(updated, "long")}.</p>
        </div>
      </Container>
      <JsonLd data={graph(breadcrumbs(trail))} />
    </>
  );
}
