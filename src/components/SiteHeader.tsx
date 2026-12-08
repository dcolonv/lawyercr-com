import Link from "next/link";
import { Suspense } from "react";
import { siteConfig } from "@/site.config";
import { MENU_ID, NavList, SiteNav } from "./SiteNav";
import { Wordmark } from "./Wordmark";

/**
 * One row on every screen. Below `sm` the sections sit behind the Menu
 * button: the list is a popover, so it opens and closes without scripts, and
 * a browser that does not know popovers shows the list as it always did.
 * From `sm` up the same list is laid out in the row (see `.site-menu`).
 */
export function SiteHeader() {
  return (
    <header className="bg-paper">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-2.5 sm:px-8 sm:py-4">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="no-underline">
          <Wordmark />
        </Link>
        <button type="button" popoverTarget={MENU_ID} className="menu-button btn btn-quiet sm:hidden">
          Menu
        </button>
        <nav id={MENU_ID} popover="auto" aria-label="Main" className="site-menu group">
          {/* The menu reads the address in the browser; the plain list stands in where the server cannot know it. */}
          <Suspense fallback={<NavList items={siteConfig.nav} />}>
            <SiteNav items={siteConfig.nav} />
          </Suspense>
        </nav>
      </div>
      <div className="guilloche" aria-hidden="true" />
    </header>
  );
}
