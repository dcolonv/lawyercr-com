import Link from "next/link";
import { Mail, TextPage } from "@/components/TextPage";
import { firms } from "@/data/firms";
import { guides } from "@/content/guides/registry";
import { pageMetadata } from "@/lib/metadata";
import { TRUST_PAGES_UPDATED } from "@/lib/site-pages";
import { siteConfig } from "@/site.config";

const path = "/about";

export const metadata = pageMetadata({
  title: `About ${siteConfig.name}`,
  absoluteTitle: true,
  description:
    "LawyerCR is an independent directory of law firms in Costa Rica for foreigners. What it is, who it is for, how it is made, and who answers for it.",
  path,
});

export default function AboutPage() {
  return (
    <TextPage
      path={path}
      crumb="About"
      title={`About ${siteConfig.name}`}
      updated={TRUST_PAGES_UPDATED}
      lead={`${siteConfig.name} is an independent directory of law firms in Costa Rica, written in English for people who are not from here and need a lawyer or a notary.`}
    >
      <h2>What you can do here</h2>
      <ul>
        <li>
          <Link href="/lawyers">Search {firms.length} law firms</Link> by name, legal matter,
          region and language. Each entry states only what the firm says on its own website, and
          the date we read it.
        </li>
        <li>
          <Link href="/verify-a-lawyer">Check a lawyer&rsquo;s or notary&rsquo;s license</Link>{" "}
          yourself, in the two official registers, with the Spanish screens explained.
        </li>
        <li>
          <Link href="/notary-fee-calculator">Work out the legal minimum notary fee</Link> and the
          taxes and stamps on a property purchase.
        </li>
        <li>
          Find <Link href="/official-lists">the lists of lawyers that embassies publish</Link>.
        </li>
        <li>
          Read <Link href="/guides">{guides.length} guides</Link> on what lawyers and notaries do
          here, what the law lets them charge, and when you need one.
        </li>
      </ul>

      <h2>Who it is for</h2>
      <p>
        People buying property, applying for residency, opening a company, settling an estate or
        dealing with a dispute in Costa Rica, who do not know the legal system or the language and
        want to choose a lawyer with their eyes open.
      </p>

      <h2>What it is not</h2>
      <ul>
        <li>
          <strong>Not a law firm.</strong> Nothing here is legal advice, and using the site does
          not make anyone your lawyer.
        </li>
        <li>
          <strong>Not a ranking.</strong> We do not rate, review or recommend firms, and a listing
          says nothing about quality.
        </li>
        <li>
          <strong>Not a referral service.</strong> We do not pass your details to firms and we take
          no share of anyone&rsquo;s fees.
        </li>
        <li>
          <strong>Not official.</strong> The site is not affiliated with any firm listed, with the
          Colegio de Abogados y Abogadas de Costa Rica, with the Dirección Nacional de Notariado or
          with any embassy.
        </li>
      </ul>

      <h2>How it is made</h2>
      <p>
        The firm entries were collected in December 2026 by reading each firm&rsquo;s own website.
        The pages we read are linked under each entry. We have not visited the firms, spoken to
        them or hired them.
      </p>
      <p>
        The guides and the calculator were researched and written with the help of AI, and checked
        against the sources they cite: statutes and decrees in the State&rsquo;s legal database,
        the pages of the bar association and the notary regulator, and embassy pages. Where we
        could not confirm something, the page says so instead of guessing.
      </p>
      <p>
        No Costa Rican lawyer has reviewed the content. Laws and fees change. Every page shows the
        date its facts were checked, and the right use of it is as a starting point: confirm
        anything that matters to you with a licensed lawyer.{" "}
        <Link href="/how-we-work">How we choose and check firms</Link> has the detail.
      </p>

      <h2>Who is behind it</h2>
      <p>
        {siteConfig.name} is an independent publication. It is not owned by a law firm and has no
        business relationship with any firm it lists. The site&rsquo;s editor answers for what is
        published here and can be reached at <Mail />.
      </p>
      <p>
        This site is new. It has no connection to any website that used this address before.
      </p>

      <h2>How it earns money</h2>
      <p>
        Listing is free for every firm. The site is built to earn from labeled sponsored listings,
        advertising and a small number of affiliate links.{" "}
        <Link href="/disclosure">How this site earns money</Link> says which of those are active
        today.
      </p>

      <h2>Found a mistake?</h2>
      <p>
        Tell us at <Mail subject="Correction" /> and say which page. We fix errors and change the
        date on the page.
      </p>
    </TextPage>
  );
}
