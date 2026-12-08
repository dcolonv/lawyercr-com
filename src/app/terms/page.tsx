import Link from "next/link";
import { Mail, TextPage } from "@/components/TextPage";
import { pageMetadata } from "@/lib/metadata";
import { TRUST_PAGES_UPDATED } from "@/lib/site-pages";
import { siteConfig } from "@/site.config";

const path = "/terms";
const title = "Terms of use";

export const metadata = pageMetadata({
  title,
  description:
    "The conditions for using LawyerCR: general information only, not legal advice, listings are not recommendations, and figures are checked on the date shown.",
  path,
});

export default function TermsPage() {
  return (
    <TextPage
      path={path}
      crumb="Terms"
      title={title}
      updated={TRUST_PAGES_UPDATED}
      lead={`By using ${siteConfig.name} you accept the conditions on this page. They are short, and the first one is the one that matters.`}
    >
      <h2>General information, not legal advice</h2>
      <p>
        {siteConfig.name} is not a law firm, and nobody writing for it is acting as your lawyer.
        Everything here is general information about Costa Rican law and about law firms. It is
        not advice on your situation, and reading it creates no lawyer and client relationship
        with anyone. Before you sign, pay or file anything, ask a lawyer licensed in Costa Rica.
      </p>

      <h2>Listings are not recommendations</h2>
      <p>
        A firm&rsquo;s entry records what the firm says about itself on its own website, on the date
        shown. We do not rate, endorse or vouch for any firm, we have not checked the license of
        the lawyers who work there, and we are not responsible for a firm&rsquo;s work, fees or
        conduct. Any agreement you make with a firm is between you and that firm.{" "}
        <Link href="/how-we-work">How listings work</Link>.
      </p>

      <h2>Accuracy and dates</h2>
      <p>
        We take care to state the law and the fees correctly and to link the source, but laws,
        fees, official websites and firms change, and we may be wrong. Each page shows the date
        its facts were checked. The official text of a law, in Spanish, always prevails over our
        description of it. The site is provided as it is, with no guarantee that it is complete,
        current or free of error.
      </p>

      <h2>The calculator</h2>
      <p>
        The fee calculator applies the minimum scale in the fee schedule and the rates in the tax
        and stamp laws it cites. It gives legal minimums and estimates, not a quote. The amount a
        notary charges, and the values a tax office or registry uses, can be higher.
      </p>

      <h2>Links to other sites</h2>
      <p>
        The site links to law firms, government bodies, embassies and commercial services. We do
        not control those sites and are not responsible for what they say or do. Links that we may
        be paid for are explained in <Link href="/disclosure">how this site earns money</Link>.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, {siteConfig.name} and the people who work on it are not
        liable for any loss that results from relying on the site, from hiring or not hiring a
        firm listed on it, or from the site being unavailable.
      </p>

      <h2>Using the content</h2>
      <p>
        The text, the design and the way the directory is compiled belong to {siteConfig.name}.
        You may quote from the site with a link to the page you quote. Please do not copy the
        directory or the guides wholesale. Firm names and marks belong to their owners, and the
        laws we cite are public.
      </p>
      <p>
        AI assistants may search the directory through <Link href="/agents">the address we publish
        for them</Link> and pass the answers on, with a link to {siteConfig.name} and the date each
        entry was checked. The same limit applies: it is not for copying the directory wholesale.
        The address is offered as it is, and we may limit or withdraw it.
      </p>

      <h2>Changes</h2>
      <p>
        We may change the site and these terms. The date at the foot of this page shows the last
        change. Questions go to <Mail subject="Terms" />.
      </p>
      <p>
        These terms are a plain statement of how the site is offered. They have not been reviewed
        by a lawyer.
      </p>
    </TextPage>
  );
}
