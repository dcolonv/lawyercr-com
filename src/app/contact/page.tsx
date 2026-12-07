import Link from "next/link";
import { Mail, TextPage } from "@/components/TextPage";
import { pageMetadata } from "@/lib/metadata";
import { TRUST_PAGES_UPDATED } from "@/lib/site-pages";
import { siteConfig } from "@/site.config";

const path = "/contact";

export const metadata = pageMetadata({
  title: `Contact ${siteConfig.name}`,
  absoluteTitle: true,
  description:
    "Write to LawyerCR to report an error, correct or remove a firm’s listing, suggest a firm, or ask about a sponsored listing. We cannot give legal advice.",
  path,
});

export default function ContactPage() {
  return (
    <TextPage
      path={path}
      crumb="Contact"
      title={`Contact ${siteConfig.name}`}
      updated={TRUST_PAGES_UPDATED}
      lead="There is one address for everything: corrections, listings, missing firms and advertising."
    >
      <p className="font-display text-[1.75rem] font-bold [font-stretch:86%]">
        <Mail />
      </p>

      <h2>Write to us about</h2>
      <ul>
        <li>
          <strong>An error.</strong> Tell us the page and what is wrong. A link to the source helps.
        </li>
        <li>
          <strong>Your firm&rsquo;s listing.</strong> To correct or remove it, write from an address
          at the firm&rsquo;s own domain. <Link href="/how-we-work">How listings work</Link>.
        </li>
        <li>
          <strong>A firm we have missed.</strong> Send its website. Listing is free, and the rule
          for inclusion is on <Link href="/how-we-work">how we work</Link>.
        </li>
        <li>
          <strong>A link that no longer works,</strong> especially to an official page or an
          embassy list.
        </li>
        <li>
          <strong>A sponsored listing.</strong> Read <Link href="/advertise">what one is</Link>{" "}
          first.
        </li>
      </ul>

      <h2>What we cannot do</h2>
      <ul>
        <li>
          <strong>Give legal advice</strong> or tell you what to do in your case. We are not
          lawyers.
        </li>
        <li>
          <strong>Recommend a lawyer.</strong> We do not rate firms.{" "}
          <Link href="/guides/how-to-choose-a-lawyer-costa-rica">How to choose one</Link> is the
          help we can give.
        </li>
        <li>
          <strong>Take up a complaint</strong> about a lawyer for you.{" "}
          <Link href="/guides/complaint-against-lawyer-costa-rica">
            Where complaints go in Costa Rica
          </Link>
          .
        </li>
        <li>
          <strong>Pass a message to a firm.</strong> Each listing links to the firm&rsquo;s own
          website.
        </li>
      </ul>
      <p>
        Please do not send documents or details of your case. What we do with the email you send
        is in the <Link href="/privacy">privacy page</Link>.
      </p>
    </TextPage>
  );
}
