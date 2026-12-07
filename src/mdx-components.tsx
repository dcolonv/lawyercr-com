import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { AffiliateLink, Disclosure } from "@/components/AffiliateLink";
import { AdSlot } from "@/components/AdSlot";
import { Callout } from "@/components/Page";

/**
 * How Markdown in the guides is rendered. Links to this site use the router;
 * links elsewhere open in a new tab. Tables are wrapped so they can scroll
 * on a narrow screen. Callout, AffiliateLink, Disclosure and AdSlot can be
 * used in any guide without importing them.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    a: ({ href = "", children, ...rest }) =>
      href.startsWith("/") || href.startsWith("#") ? (
        <Link href={href} {...rest}>
          {children}
        </Link>
      ) : (
        <a href={href} target="_blank" rel="noopener" {...rest}>
          {children}
        </a>
      ),
    table: ({ children }) => (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    ),
    Callout,
    AffiliateLink,
    Disclosure,
    AdSlot,
    ...components,
  };
}
