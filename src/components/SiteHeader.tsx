import Link from "next/link";
import { siteConfig } from "@/site.config";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  return (
    <header className="bg-paper">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="no-underline">
          <Wordmark />
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 font-display text-[1.0625rem] font-semibold [font-stretch:90%]">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-1 text-ink no-underline hover:text-stamp-deep hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="guilloche" aria-hidden="true" />
    </header>
  );
}
