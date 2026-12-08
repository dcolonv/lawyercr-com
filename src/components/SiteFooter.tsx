import Link from "next/link";
import { siteConfig } from "@/site.config";
import { Wordmark } from "./Wordmark";

const groups: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Find and check",
    links: [
      { href: "/lawyers", label: "All listed law firms" },
      { href: "/verify-a-lawyer", label: "Verify a lawyer’s license" },
      { href: "/notary-fee-calculator", label: "Notary fee calculator" },
      { href: "/official-lists", label: "Embassy lawyer lists" },
      { href: "/guides", label: "Guides" },
      { href: "/agents", label: "Connect an AI assistant" },
    ],
  },
  {
    title: "This site",
    links: [
      { href: "/about", label: "About" },
      { href: "/how-we-work", label: "How we work" },
      { href: "/advertise", label: "Advertise" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Small print",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/disclosure", label: "How this site earns money" },
      { href: "/feed.xml", label: "RSS feed" },
      { href: "/llms.txt", label: "llms.txt" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-wash">
      <div className="guilloche" aria-hidden="true" />
      <div className="mx-auto max-w-page px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-[34ch] text-[1rem] leading-[1.55] text-muted">
              {siteConfig.name} is not a law firm and does not give legal advice. It is not
              affiliated with any firm listed here, with the Colegio de Abogados y Abogadas de
              Costa Rica or with the Dirección Nacional de Notariado. A listing is not a
              recommendation.
            </p>
          </div>
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-[1.0625rem] font-bold">{group.title}</h2>
              <ul className="mt-2 text-[1rem] leading-[1.45]">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {/\.(xml|txt)$/.test(link.href) ? (
                      // A file, not a page: a plain link, so the router does not try to load it.
                      <a href={link.href} className="inline-block py-1 text-ink hover:text-stamp-deep">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="inline-block py-1 text-ink hover:text-stamp-deep">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        {siteConfig.networkSites.length > 0 ? (
          <p className="mt-10 text-[1rem] text-muted">
            From the same publisher:{" "}
            {siteConfig.networkSites.map((site, index) => (
              <span key={site.url}>
                {index > 0 ? ", " : ""}
                <a href={site.url}>{site.name}</a>
              </span>
            ))}
          </p>
        ) : null}
        <p className="label mt-10">© 2026 {siteConfig.name}</p>
      </div>
    </footer>
  );
}
