import Link from "next/link";
import { Mail, TextPage } from "@/components/TextPage";
import { firms } from "@/data/firms";
import { sources } from "@/data/sources";
import { latestDate, formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { TRUST_PAGES_UPDATED } from "@/lib/site-pages";
import { siteConfig } from "@/site.config";

const path = "/how-we-work";
const title = "How we choose and check firms";

export const metadata = pageMetadata({
  title,
  description:
    "The rule for listing a law firm on LawyerCR, what we record and leave out, how to correct or remove an entry, and how the guides are researched and dated.",
  path,
});

export default function HowWeWorkPage() {
  const lastRead = latestDate(firms.map((firm) => firm.lastVerified));
  return (
    <TextPage
      path={path}
      crumb="How we work"
      title={title}
      updated={TRUST_PAGES_UPDATED}
      lead="A listing here is a record of what a firm says about itself, with the date we read it. This page is the rulebook: who gets listed, what we write down, what we refuse to write, and how to get something fixed."
    >
      <h2>Which firms are listed</h2>
      <p>A firm is listed when all of these are true:</p>
      <ul>
        <li>It is a law firm or law office in Costa Rica.</li>
        <li>It has a working website of its own.</li>
        <li>
          That website shows the firm practices in Costa Rica and states what legal work it does.
        </li>
      </ul>
      <p>
        Most firms&rsquo; websites also give an office address, and the listing names the town.
        Where a website gives none, the listing says so, and that firm does not appear when you
        filter by region.
      </p>
      <p>
        Listing is free. Nobody has paid to be included, and a firm cannot pay to be included. The
        directory has {firms.length} firms today, last read on {formatDate(lastRead, "long")}. It
        does not claim to be complete, and a firm that is missing has not been judged: we have not
        got to it yet. <Link href="/contact">Suggest a firm</Link>.
      </p>

      <h2>What we record</h2>
      <ul>
        <li>The firm&rsquo;s name, as it writes it, and its web address.</li>
        <li>The towns in Costa Rica where its website says it has an office.</li>
        <li>The kinds of legal work its website lists, sorted into twelve plain categories.</li>
        <li>
          The languages its website is published in, and any languages it says it works in.
        </li>
        <li>The year it says it was founded and other countries where it says it has offices.</li>
        <li>One sentence of our own that describes the firm in neutral words.</li>
        <li>
          The phone number, WhatsApp line, email address and contact page its website gives for
          reaching the office, behind the listing&rsquo;s Contact button. WhatsApp appears only
          when the site itself says the number is on WhatsApp.
        </li>
        <li>The pages where we read all of this, and the date.</li>
      </ul>

      <h2>What we leave out</h2>
      <ul>
        <li>
          <strong>Praise.</strong> No &ldquo;leading&rdquo;, &ldquo;top&rdquo; or &ldquo;trusted&rdquo;,
          whoever said it. The bar&rsquo;s own{" "}
          <a href={sources.ethicsCode} target="_blank" rel="noopener">
            code of duties
          </a>{" "}
          tells lawyers to advertise without self-praise (article 30), and we hold the listings to
          the same standard.
        </li>
        <li>
          <strong>Ratings, reviews, awards and rankings.</strong> We have no way to check them and
          no basis for our own.
        </li>
        <li>
          <strong>Individual lawyers.</strong> Entries are firms. The contact details in a
          listing are the ones a firm&rsquo;s website gives for its office; we take nothing from a
          lawyer&rsquo;s own profile page. A one-lawyer office sometimes publishes that
          lawyer&rsquo;s address as the office address, and then that is what its listing shows.
        </li>
        <li>
          <strong>Prices.</strong> Fees depend on the work. The legal minimums are in{" "}
          <Link href="/guides/lawyer-fees-costa-rica">how lawyer fees work</Link>.
        </li>
      </ul>

      <h2>What a listing does not tell you</h2>
      <p>
        We read websites. We have not hired these firms, visited their offices or spoken to their
        clients, and we do not check the license of each lawyer who works at a firm. That check is
        yours to make, it is free, and it takes two minutes:{" "}
        <Link href="/verify-a-lawyer">how to verify a lawyer or notary</Link>.
      </p>

      <h2>The order of the list</h2>
      <p>
        Firms appear in alphabetical order by name. If a firm pays for a sponsored listing, it is
        shown first among the results it matches, with a Sponsored stamp, and its entry holds the
        same facts as everyone else&rsquo;s. There are no sponsored listings today unless you see
        that stamp.
      </p>
      <p>
        An AI assistant connected to the site gets every matching firm in alphabetical order. A
        sponsor gets no better place there, only a mark that says it is one.{" "}
        <Link href="/agents">How assistants use the directory</Link>.
      </p>

      <h2>&ldquo;Also listed in&rdquo;</h2>
      <p>
        This line appears when a firm&rsquo;s web address, or an email address at the firm&rsquo;s
        own domain, is in a list of lawyers published by an embassy. We compared the directory with
        the U.S., U.K., German, French and Italian lists. Embassies say
        their lists are not endorsements. <Link href="/official-lists">See the embassy lists</Link>.
      </p>

      <h2>Corrections and removal</h2>
      <p>
        If you represent a listed firm, write to <Mail subject="Listing" /> from an address at the
        firm&rsquo;s own domain and we will:
      </p>
      <ul>
        <li>correct anything that is wrong or out of date, against the firm&rsquo;s website;</li>
        <li>remove the entry, if you ask us to. You do not need to give a reason.</li>
      </ul>
      <p>We also remove a firm on our own when:</p>
      <ul>
        <li>its website disappears or stops saying where it is and what it does;</li>
        <li>it turns out not to be a law practice;</li>
        <li>an official source shows that it should not be listed.</li>
      </ul>
      <p>
        Anyone can report an error. Tell us the firm and what is wrong, and we will read the
        firm&rsquo;s site again.
      </p>

      <h2>How the guides and tools are researched</h2>
      <ul>
        <li>
          <strong>Sources first.</strong> Legal facts come from statutes and decrees as published
          in SINALEVI, the State&rsquo;s legal database, from court decisions, and from the official
          pages of the bar association, the notary regulator, the immigration authority and
          embassies. The source is linked on the page that uses it.
        </li>
        <li>
          <strong>Nothing invented.</strong> If we could not confirm a fact at its source, we left
          it out or said that we could not confirm it. Several guides have a section that lists
          exactly that.
        </li>
        <li>
          <strong>Dated.</strong> Each page shows the date its facts were checked. Amounts in
          colones are the figures in force on that date.
        </li>
        <li>
          <strong>Written with AI assistance.</strong> The research and the text were produced
          with the help of AI and checked against the sources cited. No Costa Rican lawyer has
          reviewed them. The site&rsquo;s editor answers for them.
        </li>
        <li>
          <strong>Corrected in the open.</strong> When we fix an error, we change the text and the
          date on the page.
        </li>
      </ul>

      <h2>Money and independence</h2>
      <p>
        We do not take a share of legal fees, we do not sell your details to firms, and we are not
        paid per enquiry. Those are not only our preferences. The fee schedule forbids a lawyer to
        share fees with anyone who is not a lawyer (
        <a href={sources.feeDecreePdf} target="_blank" rel="noopener">
          Decreto 41457-JP
        </a>
        , article 4), and the code of duties forbids lawyers to obtain clients through third
        parties, paid or not (article 29). A directory that sold referrals would be asking the
        firms it lists to break both.
      </p>
      <p>
        What we do sell, or plan to, is described in{" "}
        <Link href="/disclosure">how this site earns money</Link>. Who is behind the site is on the{" "}
        <Link href="/about">about page</Link>. {siteConfig.name} gives no legal advice:{" "}
        <Link href="/terms">terms of use</Link>, and what it collects is in the{" "}
        <Link href="/privacy">privacy page</Link>.
      </p>
    </TextPage>
  );
}
