import Link from "next/link";
import { SponsoredStamp } from "@/components/Stamp";
import { Mail, TextPage } from "@/components/TextPage";
import { sources } from "@/data/sources";
import { pageMetadata } from "@/lib/metadata";
import { TRUST_PAGES_UPDATED } from "@/lib/site-pages";
import { siteConfig } from "@/site.config";

const path = "/advertise";
const title = "Sponsored listings for law firms";

export const metadata = pageMetadata({
  title,
  description:
    "A sponsored listing on LawyerCR shows a Costa Rican law firm first in the lists it matches, labeled Sponsored, for a flat fee. What it includes and how to ask.",
  path,
});

export default function AdvertisePage() {
  return (
    <TextPage
      path={path}
      crumb="Advertise"
      title={title}
      updated={TRUST_PAGES_UPDATED}
      lead="Being listed is free. A sponsored listing is the one thing a firm can pay for: its entry is shown first in the lists it matches, with a label that says so."
    >
      <h2>Who reads this site</h2>
      <p>
        The site is written in English for people from outside Costa Rica who are looking for a
        lawyer or a notary here: property buyers, residency applicants, people forming a company,
        heirs, and people with a dispute.
      </p>
      <p>
        The site is new, so there are no traffic figures to publish yet. Ask before you commit,
        and judge by the numbers for the pages your listing would appear on.
      </p>

      <h2>What a sponsored listing is</h2>
      <ul>
        <li>
          Your firm&rsquo;s entry appears first on <Link href="/lawyers">the directory</Link> and on
          the practice-area and region pages it matches, above the alphabetical list.
        </li>
        <li>
          It carries this stamp: <SponsoredStamp />
        </li>
        <li>
          Its link to your website is marked <code>rel=&quot;sponsored nofollow&quot;</code>, as
          search engines require for paid links.
        </li>
        <li>It runs for a fixed period, for a flat fee agreed in advance.</li>
        <li>
          It applies to the pages of this website. In the answers the site gives to{" "}
          <Link href="/agents">AI assistants</Link>, your firm keeps its alphabetical place and is
          marked as a sponsor.
        </li>
      </ul>

      <h2>What it is not</h2>
      <ul>
        <li>
          <strong>Not different content.</strong> A sponsored entry shows the same facts as every
          other entry, read from your website: offices, areas of practice, languages. No slogans,
          no claims of rank or quality, no awards.
        </li>
        <li>
          <strong>Not a recommendation.</strong> We do not endorse sponsors, and the page says so.
        </li>
        <li>
          <strong>Not pay per client.</strong> We do not sell enquiries or take a share of fees,
          at any price.
        </li>
      </ul>
      <p>
        These limits follow the rules your profession works under. The bar&rsquo;s{" "}
        <a href={sources.ethicsCode} target="_blank" rel="noopener">
          code of duties
        </a>{" "}
        allows advertising in any medium, done with moderation and without self-praise (article
        30), and forbids obtaining clients through third parties (article 29). The fee schedule
        forbids sharing fees with non-lawyers (
        <a href={sources.feeDecreePdf} target="_blank" rel="noopener">
          Decreto 41457-JP
        </a>
        , article 4). A flat fee for a labeled, factual placement is advertising. Whether it suits
        your firm is for you to judge under those rules.
      </p>

      <h2>Who can sponsor</h2>
      <p>
        A firm that meets <Link href="/how-we-work">the listing rule</Link>: a law firm or law
        office in Costa Rica with its own website that states what legal work it does. If
        your firm is not listed yet, send us its website. That part is free.
      </p>

      <h2>How to ask</h2>
      <p>
        Write to <Mail subject="Sponsored listing" /> from an address at your firm&rsquo;s domain,
        with the firm&rsquo;s name and the pages you are interested in. We will reply with the
        current rate and the dates available.
      </p>
      <p>
        {siteConfig.name} does not sell links in articles, guest posts or unlabeled placement of
        any kind. <Link href="/disclosure">How this site earns money</Link>.
      </p>
    </TextPage>
  );
}
