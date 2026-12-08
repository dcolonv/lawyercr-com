import Link from "next/link";
import { Suspense } from "react";
import { siteConfig } from "@/site.config";
import { NavList, SiteNav } from "./SiteNav";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  return (
    <header className="bg-paper">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="no-underline">
          <Wordmark />
        </Link>
        <nav aria-label="Main">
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
