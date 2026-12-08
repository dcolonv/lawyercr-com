import Link from "next/link";
import { BrowseLinks } from "@/components/directory/BrowseLinks";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/Page";
import { CheckedStamp } from "@/components/Stamp";
import { guides } from "@/content/guides/registry";
import { firms } from "@/data/firms";
import { languageNames, practiceAreas, regions } from "@/data/taxonomy";
import { languagesInUse } from "@/lib/directory";
import { formatColones, latestDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { notaryFee } from "@/lib/notary-fee";
import { graph, organization, website } from "@/lib/structured-data";
import { transferCharges } from "@/lib/transfer-costs";
import { siteConfig } from "@/site.config";

export const metadata = pageMetadata({
  title: `${siteConfig.name}: find and check a lawyer in Costa Rica`,
  absoluteTitle: true,
  description: siteConfig.description,
  path: "/",
});

/** How each region reads after "in" in the sentence at the top of the page. */
const REGION_IN_SENTENCE: Record<string, string> = {
  "central-valley": "San José and the Central Valley",
  guanacaste: "Guanacaste",
  "central-pacific": "the Central Pacific",
  "south-pacific": "the South Pacific",
  caribbean: "the Caribbean coast",
  northern: "the Northern zone",
};

const FEE_EXAMPLES = [50_000_000, 100_000_000, 250_000_000];

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="max-w-[18ch]">
      {children}
    </h2>
  );
}

export default function HomePage() {
  const languages = languagesInUse(firms);
  const checked = latestDate(firms.map((firm) => firm.lastVerified));
  const featuredGuides = guides.slice(0, 6);

  return (
    <>
      <section aria-labelledby="find">
        <Container className="pb-14 pt-12 sm:pb-20 sm:pt-20">
          {/* The heading and the sentence under it are one form: fill in the blanks, get the list. */}
          <form action="/lawyers" method="get">
            <h1 id="find" className="max-w-none text-[clamp(2.5rem,1.1rem+6.2vw,5.25rem)]">
              Find a lawyer in Costa Rica
            </h1>
            <p className="mt-4 max-w-[46ch] font-display text-[clamp(1.5rem,1.25rem+1vw,2rem)] font-semibold leading-[1.75] [font-stretch:82%]">
              {/* Each clause moves to the next line as one piece, so a line never ends on a stray word. */}
              <span className="inline-block max-w-full">
                for{" "}
                <select name="matter" aria-label="Legal matter" className="blank" defaultValue="">
                  <option value="">any legal matter</option>
                  {practiceAreas.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.need}
                    </option>
                  ))}
                </select>
              </span>{" "}
              <span className="inline-block max-w-full">
                in{" "}
                <select name="region" aria-label="Region" className="blank" defaultValue="">
                  <option value="">any part of the country</option>
                  {regions.map((region) => (
                    <option key={region.id} value={region.id}>
                      {REGION_IN_SENTENCE[region.id]}
                    </option>
                  ))}
                </select>
              </span>{" "}
              <span className="inline-block max-w-full">
                who works in{" "}
                <select name="lang" aria-label="Language" className="blank" defaultValue="en">
                  <option value="">any language</option>
                  {languages.map((code) => (
                    <option key={code} value={code}>
                      {languageNames[code]}
                    </option>
                  ))}
                </select>
                .
              </span>
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button type="submit" className="btn px-7 text-[1.1875rem]">
                Show matching firms
              </button>
              <Link href="/lawyers" className="font-display font-semibold [font-stretch:90%]">
                See all {firms.length} listed firms
              </Link>
            </div>
          </form>
          <div className="mt-12 flex max-w-text flex-wrap items-center gap-x-5 gap-y-3">
            <CheckedStamp date={checked} />
            <p className="label min-w-[16rem] flex-1">
              Every listing is read on the firm&rsquo;s own website and dated. No ratings, no paid
              rankings, and a listing is not a recommendation.
            </p>
          </div>
        </Container>
      </section>

      <div className="border-y border-rule bg-sheet [--stamp-gap:var(--color-sheet)]">
        <Container className="grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading id="check">Check the license before you pay anyone</SectionHeading>
            <p className="mt-4 max-w-text">
              Only a member of the Colegio de Abogados y Abogadas de Costa Rica may act as a lawyer
              here, and only a notary registered with the Dirección Nacional de Notariado may sign
              a deed. Both bodies run a free public lookup. It takes two minutes and it is the one
              check no directory, including this one, can do for you.
            </p>
            <p className="mt-6">
              <Link href="/verify-a-lawyer" className="btn">
                How to verify a lawyer or notary
              </Link>
            </p>
          </div>
          <dl className="self-start border-t-2 border-ink">
            {[
              {
                term: "Is this person a lawyer?",
                body: "Search the bar association’s member lookup by name, bar number or ID number. It also has a list of suspended members.",
              },
              {
                term: "Can they act as a notary?",
                body: "Search the notary regulator’s register. A notary who may sign deeds today is shown as HABILITADO.",
              },
              {
                term: "Is the fee quote plausible?",
                body: "Minimum fees are set by decree. A quote far below the legal minimum is a warning sign, not a bargain.",
              },
            ].map((row) => (
              <div key={row.term} className="grid gap-x-6 border-b border-rule py-4 sm:grid-cols-[13rem_1fr]">
                <dt className="font-display text-[1.1875rem] font-bold leading-[1.25] [font-stretch:86%]">
                  {row.term}
                </dt>
                <dd className="mt-1 text-[1.0625rem] leading-[1.5] sm:mt-0">{row.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <Container className="grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <SectionHeading id="fees">Know the notary&rsquo;s fee before the quote arrives</SectionHeading>
          <p className="mt-4 max-w-text">
            A notary in Costa Rica may not charge less than a scale set by law: 2% of the value at
            the bottom, falling to 1% above ₡33 million. A property purchase also pays a 1.5%
            transfer tax, a registry fee and stamps. The calculator works out each line for your
            price, in colones or dollars, and links the statute behind it.
          </p>
          <p className="mt-6">
            <Link href="/notary-fee-calculator" className="btn">
              Open the fee calculator
            </Link>
          </p>
        </div>
        <div className="table-wrap self-start">
          <table>
            <caption className="sr-only">Statutory costs of a property purchase at three prices</caption>
            <thead>
              <tr>
                <th scope="col">Price</th>
                <th scope="col" className="text-right">
                  Notary, minimum
                </th>
                <th scope="col" className="text-right">
                  Taxes and stamps
                </th>
              </tr>
            </thead>
            <tbody>
              {FEE_EXAMPLES.map((value) => (
                <tr key={value}>
                  <td className="num">{formatColones(value)}</td>
                  <td className="num text-right">{formatColones(notaryFee(value).fee)}</td>
                  <td className="num text-right">{formatColones(transferCharges(value).total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>

      <div className="border-t border-rule">
        <Container className="py-14">
          <SectionHeading id="browse">Browse the directory</SectionHeading>
          <p className="mt-4 max-w-text">
            Each list explains what that kind of work involves in Costa Rica and what the fee
            schedule says it costs, then shows the firms that offer it.
          </p>
          <div className="mt-8">
            <BrowseLinks />
          </div>
        </Container>
      </div>

      {featuredGuides.length > 0 ? (
        <div className="border-t border-rule">
          <Container className="py-14">
            <SectionHeading id="guides">Plain answers before you hire</SectionHeading>
            <ul className="mt-8 grid gap-x-14 gap-y-8 md:grid-cols-2">
              {featuredGuides.map((guide) => (
                <li key={guide.slug}>
                  <h3>
                    <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                  </h3>
                  <p className="mt-2 text-[1.0625rem] leading-[1.55]">{guide.answer}</p>
                </li>
              ))}
            </ul>
            <p className="mt-9">
              <Link href="/guides" className="inline-block py-1 font-display font-semibold [font-stretch:90%]">
                All {guides.length} guides
              </Link>
            </p>
          </Container>
        </div>
      ) : null}

      <div className="border-t border-rule">
        <Container className="grid gap-x-16 gap-y-6 py-14 lg:grid-cols-[1fr_1.15fr]">
          <SectionHeading id="with-ai">Ask your AI assistant to search it</SectionHeading>
          <div>
            <p className="max-w-text">
              Claude, ChatGPT and other assistants can connect to this directory and search it for
              you: by legal matter, region, language or embassy list, with each firm&rsquo;s phone
              number and the date its entry was checked. It is free and there is nothing to sign
              up for.
            </p>
            <p className="mt-6">
              <Link href="/agents" className="btn">
                Try with AI
              </Link>
            </p>
          </div>
        </Container>
      </div>

      <div className="border-t border-rule">
        <Container className="py-14">
          <SectionHeading id="about">Who is behind this directory</SectionHeading>
          <div className="prose mt-4">
            <p>
              {siteConfig.name} is an independent publication. It is not a law firm, does not give
              legal advice and takes no commission from any firm for sending it clients. Firms are
              listed free of charge when their own website shows they practice in Costa Rica and
              states the work they do, and every entry shows the date we last read those pages.
            </p>
            <p>
              <Link href="/about">About {siteConfig.name}</Link>,{" "}
              <Link href="/how-we-work">how we choose and check firms</Link>, and{" "}
              <Link href="/disclosure">how the site earns money</Link>. Lawyers:{" "}
              <Link href="/contact">correct, add or remove a listing</Link>.
            </p>
          </div>
        </Container>
      </div>

      <JsonLd data={graph(website(), organization())} />
    </>
  );
}
