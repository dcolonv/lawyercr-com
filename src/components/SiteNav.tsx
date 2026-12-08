"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type NavItem = { href: string; label: string };

/** The id the header's Menu button opens. */
export const MENU_ID = "site-menu";

/** "page" for the page itself, "true" for the section a deeper page belongs to. */
function currentState(pathname: string | null, href: string): "page" | "true" | undefined {
  if (!pathname) return undefined;
  if (pathname === href) return "page";
  return pathname.startsWith(`${href}/`) ? "true" : undefined;
}

/** The header stays in place between pages, so an open phone menu is closed by hand. */
function closeMenu() {
  const menu = document.getElementById(MENU_ID);
  try {
    if (menu?.matches(":popover-open")) menu.hidePopover();
  } catch {
    // A browser without popovers never opened it.
  }
}

/**
 * The list of sections. In the row it is a line of links; inside the opened
 * phone menu (`group-open`) it is a column of full-width rows.
 */
export function NavList({
  items,
  pathname = null,
}: {
  items: readonly NavItem[];
  pathname?: string | null;
}) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1 font-display text-[1.0625rem] font-semibold [font-stretch:90%] group-open:block group-open:text-[1.1875rem]">
      {items.map((item) => (
        <li key={item.href} className="group-open:border-t group-open:border-rule group-open:first:border-t-0">
          <Link
            href={item.href}
            aria-current={currentState(pathname, item.href)}
            suppressHydrationWarning
            onClick={closeMenu}
            className="inline-block py-1 text-ink no-underline decoration-stamp decoration-2 underline-offset-[0.4em] hover:text-stamp-deep hover:underline aria-[current]:underline group-open:block group-open:py-3"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The header menu, with the current section marked. */
export function SiteNav({ items }: { items: readonly NavItem[] }) {
  // The row layout takes over at `sm`; a menu left open across that width would float over it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 40rem)");
    const onChange = () => {
      if (wide.matches) closeMenu();
    };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return <NavList items={items} pathname={usePathname()} />;
}
