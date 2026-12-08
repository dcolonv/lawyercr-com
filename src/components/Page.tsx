import type { ReactNode } from "react";
import Link from "next/link";

/** Page-width container with the site’s side padding. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>;
}

export type Crumb = { href: string; label: string };

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="label">
      <ol className="flex flex-wrap gap-x-2">
        {trail.map((crumb, index) => (
          <li key={crumb.href} className="flex gap-x-2">
            {index > 0 ? (
              <span aria-hidden="true" className="py-1">
                /
              </span>
            ) : null}
            <Link
              href={crumb.href}
              aria-current={index === trail.length - 1 ? "page" : undefined}
              className="inline-block py-1 text-muted hover:text-stamp-deep"
            >
              {crumb.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * The top of every inner page: optional breadcrumb, the h1, and a lead paragraph.
 * `corner` sits at the far end of the breadcrumb line, where a received stamp
 * goes on a paper form; it takes no line of its own unless the two do not fit.
 */
export function PageHeader({
  title,
  lead,
  trail,
  corner,
  children,
}: {
  title: string;
  lead?: ReactNode;
  trail?: Crumb[];
  corner?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Container className="pb-8 pt-8 sm:pt-14">
      {trail && corner ? (
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <Breadcrumbs trail={trail} />
          <div className="pr-1">{corner}</div>
        </div>
      ) : trail ? (
        <Breadcrumbs trail={trail} />
      ) : null}
      <h1 className={`max-w-[20ch] ${trail ? "mt-4" : ""}`}>{title}</h1>
      {lead ? (
        <p className="mt-5 max-w-text text-pretty text-[1.3125rem] leading-[1.5] text-ink">{lead}</p>
      ) : null}
      {children}
    </Container>
  );
}

/** A boxed note inside long-form text. `tone="warning"` is for things that cost money or rights. */
export function Callout({
  title,
  tone = "note",
  children,
}: {
  title?: string;
  tone?: "note" | "warning";
  children: ReactNode;
}) {
  const edge = tone === "warning" ? "border-alert" : "border-stamp";
  return (
    <aside className={`rounded-[3px] border-l-4 ${edge} bg-sheet px-5 py-4 text-[1.0625rem] leading-[1.55]`}>
      {title ? (
        <p className="font-display font-bold [font-stretch:88%]">{title}</p>
      ) : null}
      <div className={title ? "mt-1 space-y-3" : "space-y-3"}>{children}</div>
    </aside>
  );
}

/** The line every guide and tool carries. */
export function NotLegalAdvice({ checked }: { checked?: string }) {
  return (
    <p className="label max-w-text">
      General information, not legal advice. Laws and fees change
      {checked ? `; the facts on this page were checked on ${checked}` : ""}. For a decision about
      your own case, ask a lawyer licensed in Costa Rica.
    </p>
  );
}
