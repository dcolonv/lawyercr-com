"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; label: string };

/** "page" for the page itself, "true" for the section a deeper page belongs to. */
function currentState(pathname: string | null, href: string): "page" | "true" | undefined {
  if (!pathname) return undefined;
  if (pathname === href) return "page";
  return pathname.startsWith(`${href}/`) ? "true" : undefined;
}

/**
 * The main menu. The section you are in is underlined in the stamp color and
 * marked with aria-current. Without a pathname (the fallback the server sends
 * for a path it cannot know in advance) no item is marked.
 */
export function NavList({
  items,
  pathname = null,
}: {
  items: readonly NavItem[];
  pathname?: string | null;
}) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1 font-display text-[1.0625rem] font-semibold [font-stretch:90%]">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={currentState(pathname, item.href)}
            // An unknown address is answered with the prerendered not-found page, whose
            // HTML was made for another path, so this one attribute may differ on arrival.
            suppressHydrationWarning
            className="inline-block py-1 text-ink no-underline decoration-stamp decoration-2 underline-offset-[0.4em] hover:text-stamp-deep hover:underline aria-[current]:underline"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteNav({ items }: { items: readonly NavItem[] }) {
  return <NavList items={items} pathname={usePathname()} />;
}
